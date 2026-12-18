var i = n(350835),
    r = n(599026),
    a = n(440594),
    s = n(541806),
    l = n(765379),
    o = n(90644),
    d = n(189117),
    c = n(82149),
    u = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                n = e?.name === "" ? null : e?.name,
                _ = e?.details === "" ? null : e?.details,
                E = e?.state === "" ? null : e?.state,
                f = e?.type === i.$.STREAMING ? (_ ?? n) : n;
            if (
                (e?.status_display_type === r.A.NAME && null != n
                    ? (f = n)
                    : e?.status_display_type === r.A.STATE && null != E
                      ? (f = E)
                      : e?.status_display_type === r.A.DETAILS && null != _ && (f = _),
                (0, l.A)(e) || (0, d.$_)(e))
            ) {
                let e = (0, a.A)(n);
                return { text: e, tooltip: e };
            }
            if (e?.type === i.$.PLAYING && null != f)
                return { text: f, tooltip: u.intl.formatToPlainString(u.t.lFApmz, { game: f }) };
            if ((0, o.A)(e) && t && null != E) {
                let e = E.split("; ")?.join(", ");
                return { text: e, tooltip: u.intl.formatToPlainString(u.t.Vnuxue, { name: e }) };
            }
            return (0, c.Cy)(e) && null != n
                ? { text: n, tooltip: u.intl.formatToPlainString(u.t.pW3Ip3, { name: n }) }
                : e?.type === i.$.LISTENING && null != f
                  ? { text: f, tooltip: u.intl.formatToPlainString(u.t.Vnuxue, { name: f }) }
                  : (0, s.A)(e) && t && null != _
                    ? { text: _, tooltip: u.intl.formatToPlainString(u.t.pW3Ip3, { name: _ }) }
                    : e?.type === i.$.WATCHING && null != f
                      ? { text: f, tooltip: u.intl.formatToPlainString(u.t.pW3Ip3, { name: f }) }
                      : e?.type === i.$.COMPETING && null != f
                        ? { text: f, tooltip: u.intl.formatToPlainString(u.t.QQ2wVE, { name: f }) }
                        : e?.type === i.$.STREAMING && null != f
                          ? { text: f, tooltip: u.intl.formatToPlainString(u.t["0wJXSh"], { name: f }) }
                          : {};
        },
    },
);
