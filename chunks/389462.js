var a = r(873298),
    i = r(406935),
    c = r(52133),
    s = r(361157),
    u = r(253932),
    n = r(408418),
    l = r(750714);
r(652215);
let o = (0, n.r)("textAndImages", "explicitContentSettings", u.Iv, u.Vv, { comparator: c.A }),
    p = (0, n.r)(
        "textAndImages",
        "explicitContentFilter",
        (e) => e?.value ?? l.Je.NON_FRIENDS,
        (e) => i.ZQ.create({ value: e }),
    ),
    d = (0, n.r)("textAndImages", "goreContentSettings", u.NF, u._8, { comparator: c.A }),
    v = (0, n.r)(
        "privacy",
        "defaultMessageRequestRestricted",
        (e) => e?.value,
        (e) => i._t.create({ value: e }),
    ),
    m = (0, n.r)(
        "privacy",
        "defaultGuildsRestricted",
        (e) => e ?? !1,
        (e) => e,
    ),
    y = (0, n.r)(
        "privacy",
        "defaultGuildsRestrictedV2",
        (e) => e?.value,
        (e) => i._t.create({ value: e }),
    ),
    _ = (0, n.r)(
        "privacy",
        "friendSourceFlags",
        (e) => e?.value ?? 14,
        (e) => i.ZQ.create({ value: e }),
    ),
    g = (0, n.r)(
        "privacy",
        "dropsOptedOut",
        (e) => e?.value ?? !1,
        (e) => i._t.create({ value: e }),
    ),
    S = (0, n.r)(
        "privacy",
        "quests3PDataOptedOut",
        (e) => e?.value ?? !1,
        (e) => i._t.create({ value: e }),
    ),
    f = (0, n.r)(
        "safetySettings",
        "spendingLimitSettings",
        (e) => {
            let t = e?.oneTimePurchaseLimit;
            return null == t ? null : { amount: Number(t.amount), currency: t.currency };
        },
        (e) => {
            if (null == e) return a.te.create({});
            let { amount: t, currency: r } = e;
            return a.te.create({ oneTimePurchaseLimit: a.uK.create({ amount: String(t), currency: r }) });
        },
        { comparator: s.Ky },
    ),
    h = (0, n.r)(
        "safetySettings",
        "subscriptionPurchasesAllowed",
        (e) => e?.value,
        (e) => i._t.create({ value: e }),
    );
r.d(t, {}, { Bx: h, ES: v, fD: f, kf: g, oQ: d, p7: o, qz: m, sM: p, up: _, yH: S, yr: y });
