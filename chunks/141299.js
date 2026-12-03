var r = n(73153),
    s = n(975189),
    i = n(233470),
    o = n(260498),
    l = n(814662);
function a(e) {
    let t = o.Ay.getIntegrationStatus(e);
    return t?.integration_installed === !0 && ((0, l.Qq)(t) ? null == (0, l.Zu)(t) : !0 !== t.bot_permissions_changed);
}
let c = new Map();
function d(e, t, n) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
    return (
        !!(0, s.b4)(e, "preview bot answer", (e) => e.sendPreviewBotAnswer(t, n, i)) &&
        (r.h.dispatch({ type: "CONJURE_PREVIEW_ADD_BOT_PROMPT_SET", projectId: e, prompt: null }), !0)
    );
}
n.d(
    t,
    {},
    {
        aS: a,
        lD: {
            preview_add_bot_prompt(e, t) {
                let { projectId: n } = t,
                    { prompt: s } = e;
                (c.set(n, s?.id ?? null), null != s && a(n))
                    ? (async function (e, t) {
                          let n = !0;
                          try {
                              await (0, i.U1)(e);
                          } catch {
                              n = !1;
                          }
                          c.get(e) === t.id &&
                              (n && a(e)
                                  ? d(e, t.id, "added")
                                  : r.h.dispatch({
                                        type: "CONJURE_PREVIEW_ADD_BOT_PROMPT_SET",
                                        projectId: e,
                                        prompt: t,
                                    }));
                      })(n, s)
                    : r.h.dispatch({ type: "CONJURE_PREVIEW_ADD_BOT_PROMPT_SET", projectId: n, prompt: s });
            },
        },
        xy: d,
    },
);
