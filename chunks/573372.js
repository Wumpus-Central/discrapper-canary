n.d(
    e,
    {},
    {
        b: function (t, e) {
            return 202 === t
                ? { ok: !1, code: "unconfirmed", message: e }
                : t >= 200 && t < 300
                  ? { ok: !0 }
                  : { ok: !1, code: 410 === t ? "expired" : "failed", message: e };
        },
    },
);
