var i = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            return null == e || "object" != typeof e
                ? null
                : "code" in e && "ECONNABORTED" === e.code && "timeout" in e && null != e.timeout
                  ? i.intl.string(i.t.kEzA9E)
                  : "status" in e && "number" == typeof e.status && e.status >= 500 && e.status < 600
                    ? i.intl.string(i.t.Bm7DFg)
                    : "crossDomain" in e && !0 === e.crossDomain
                      ? i.intl.string(i.t.VQeOps)
                      : null;
        },
    },
);
