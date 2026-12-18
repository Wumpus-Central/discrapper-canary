n.d(t, { A: () => c });
var i = n(477900),
    r = n(582128),
    a = n(826059),
    s = n(9578),
    l = n(380610),
    o = n(355435),
    d = n(421682);
function u(e) {
    return null != e.target && (0, d.m)(e.target, null != e.title && "" !== e.title ? e.title : (0, a.$)(e.content));
}
function c(e) {
    return {
        react(t, n, c) {
            if (e.enableBuildOverrides && (0, l.vS)(t.target))
                return (0, i.jsx)(r.Fragment, { children: (0, i.jsx)(o.default, { url: t.target }, t.target) }, c.key);
            let _ = n(t.content, c),
                E = "string" == typeof t.title && 0 !== t.title.length ? t.title : (0, a.$)(t.content),
                f = e?.mustConfirmExternalLink
                    ? (e) => (
                          e?.stopPropagation(),
                          e?.preventDefault(),
                          (0, d.h)({
                              href: t.target,
                              shouldConfirm: !0,
                              messageId: c.messageId,
                              channelId: c.channelId,
                          }),
                          !0
                      )
                    : void 0;
            if (c.previewLinkTarget && !u(t)) {
                let e = `

(${t.target})`;
                (E.length + e.length > 1024 && ((e = "..." + e), (E = (E = E.substr(0, 1024 - e.length)).trimEnd())),
                    (E += e));
            }
            return c.noStyleAndInteraction
                ? (0, i.jsx)("span", { title: E, children: _ }, c.key)
                : (0, i.jsx)(
                      s.A,
                      {
                          title: E,
                          href: t.target,
                          trusted: function () {
                              return u(t);
                          },
                          onClick: f,
                          messageId: c.messageId,
                          channelId: c.channelId,
                          children: _,
                      },
                      c.key,
                  );
        },
    };
}
