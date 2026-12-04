import { NextRequest, NextResponse } from "next/server";
import {
  PlanId,
  pricingConfig,
  siteConfig,
} from "@/lib/config";
import { getStripe, isStripeConfigured } from "@/lib/stripe";

type Body = {
  plan?: PlanId;
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  preferredDate?: string;
  timeWindow?: string;
  notes?: string;
};

export async function POST(req: NextRequest) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const plan = body.plan;
  if (plan !== "one_off" && plan !== "season_sub") {
    return NextResponse.json({ error: "Choose a valid plan." }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const phone = String(body.phone || "").trim();
  const address = String(body.address || "").trim();

  if (!name || !email || !phone || !address) {
    return NextResponse.json(
      { error: "Name, email, phone, and address are required." },
      { status: 400 },
    );
  }

  const metadata = {
    plan,
    customer_name: name,
    phone,
    address,
    preferred_date: String(body.preferredDate || ""),
    time_window: String(body.timeWindow || ""),
    notes: String(body.notes || "").slice(0, 500),
  };

  if (!isStripeConfigured()) {
    return NextResponse.json({
      demo: true,
      message:
        "Booking details look good. Stripe is not configured yet — add STRIPE_SECRET_KEY and price IDs (or rely on inline price_data) in .env.local to open real Checkout.",
      received: { plan, name, email, address },
    });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe client unavailable." },
      { status: 500 },
    );
  }

  const origin =
    req.headers.get("origin") ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    siteConfig.url;

  try {
    if (plan === "one_off") {
      const oneOffPriceId = process.env.STRIPE_PRICE_ONE_OFF;
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        customer_email: email,
        success_url: `${origin}/book/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/book?canceled=1`,
        metadata,
        line_items: [
          oneOffPriceId
            ? { price: oneOffPriceId, quantity: 1 }
            : {
                quantity: 1,
                price_data: {
                  currency: pricingConfig.currency,
                  unit_amount: pricingConfig.oneOff.unitAmount,
                  product_data: {
                    name: pricingConfig.oneOff.name,
                    description: `${pricingConfig.oneOff.description} — ${address}`,
                  },
                },
              },
        ],
      });

      return NextResponse.json({ url: session.url });
    }

    const subPriceId = process.env.STRIPE_PRICE_SUBSCRIPTION;
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer_email: email,
      success_url: `${origin}/book/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/book?canceled=1&plan=season_sub`,
      metadata,
      line_items: [
        subPriceId
          ? { price: subPriceId, quantity: 1 }
          : {
              quantity: 1,
              price_data: {
                currency: pricingConfig.currency,
                unit_amount: pricingConfig.subscription.unitAmount,
                recurring: { interval: pricingConfig.subscription.interval },
                product_data: {
                  name: pricingConfig.subscription.name,
                  description: pricingConfig.subscription.description,
                },
              },
            },
      ],
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Stripe Checkout failed.";
    console.error("[checkout]", message);
    return NextResponse.json(
      {
        error:
          "Could not create Checkout session. Check Stripe keys and price configuration.",
      },
      { status: 502 },
    );
  }
}
