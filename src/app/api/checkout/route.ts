import { NextRequest, NextResponse } from "next/server";
import { PlanId, pricingConfig, siteConfig } from "@/lib/config";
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

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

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
  const preferredDate = String(body.preferredDate || "").trim();
  const timeWindow = String(body.timeWindow || "").trim();
  const notes = String(body.notes || "").trim().slice(0, 500);

  if (!name || name.length < 2) {
    return NextResponse.json({ error: "Enter your full name." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  }
  if (phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json(
      { error: "Enter a phone with at least 10 digits." },
      { status: 400 },
    );
  }
  if (!address || address.length < 5) {
    return NextResponse.json(
      { error: "Enter the full service address." },
      { status: 400 },
    );
  }
  if (plan === "one_off") {
    if (!preferredDate) {
      return NextResponse.json(
        { error: "Pick a preferred date for one-time clears." },
        { status: 400 },
      );
    }
    if (!timeWindow) {
      return NextResponse.json(
        { error: "Pick a time window for one-time clears." },
        { status: 400 },
      );
    }
  }

  const metadata = {
    plan,
    customer_name: name,
    phone,
    address,
    preferred_date: preferredDate,
    time_window: timeWindow,
    notes,
  };

  const origin =
    req.headers.get("origin") ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    siteConfig.url;

  // Demo mode: progress past missing Stripe keys to a confirmation page
  if (!isStripeConfigured()) {
    const params = new URLSearchParams({
      demo: "1",
      plan,
      name,
    });
    console.info("[checkout] demo mode booking:", metadata);
    return NextResponse.json({
      demo: true,
      url: `${origin}/book/success?${params.toString()}`,
      message:
        "Stripe keys not configured — continuing in demo confirmation mode.",
    });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe client unavailable." },
      { status: 500 },
    );
  }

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
