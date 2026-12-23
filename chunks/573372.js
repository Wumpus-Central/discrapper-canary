t.d(
    l,
    {},
    {
        b: function (e, l) {
            return 202 === e
                ? { ok: !1, code: "unconfirmed", message: l }
                : e >= 200 && e < 300
                  ? { ok: !0 }
                  : { ok: !1, code: 410 === e ? "expired" : "failed", message: l };
        },
    },
);
