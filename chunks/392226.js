var i = n(136857),
    r = n(740286),
    a = n(65125),
    s = n(26279);
n.d(
    t,
    {},
    {
        i: function (e) {
            let t = e.unsatisfied_constraints?.find((e) => {
                let { reason_code: t } = e;
                return t === a.j.PURCHASE_RESTRICTED;
            });
            if (null != t)
                return new i.Ay(
                    t.message ?? "",
                    (0, r.$2)(t) ?? i.Ay.ErrorCodes.BILLING_PURCHASE_BLOCKED_BY_RESTRICTION,
                );
            let { error: n } = e;
            return null == n || n.code === s.lD.UNKNOWN_ERROR_CODE ? null : new i.Ay(n.message, n.billing_error_code);
        },
    },
);
