l.d(
    t,
    {},
    {
        b: function (e, t) {
            return 202 === e
                ? { ok: !1, code: "unconfirmed", message: t }
                : e >= 200 && e < 300
                  ? { ok: !0 }
                  : { ok: !1, code: 410 === e ? "expired" : "failed", message: t };
        },
    },
);
