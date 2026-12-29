var r = n(736553),
    i = n(382541);
async function l(e, t, n) {
    let l,
        { ticket: u, baseUrl: a } = await (0, i.dv)(e),
        o = new r.u();
    try {
        await new Promise((e, r) => {
            ((l = setTimeout(() => r(Error("Timed out sending the message")), 2e4)),
                o.open({
                    url: a,
                    ticket: u,
                    onEvent: (i) => {
                        if ("hello" === i.type) {
                            let l = n(i);
                            if (null == l) return void e();
                            try {
                                o.sendUserMessage(l, t);
                            } catch (e) {
                                r(e);
                            }
                        } else
                            "user_message" === i.type && i.nonce === t
                                ? e()
                                : "step" === i.type &&
                                  "turn_result" === i.kind &&
                                  "error" === i.result &&
                                  null == i.turn_id &&
                                  r(Error(i.summary ?? "The message was refused"));
                    },
                    onClose: () => r(Error("Connection closed before the message was stored")),
                }));
        });
    } finally {
        (clearTimeout(l), o.close());
    }
}
n.d(
    t,
    {},
    {
        KN: function (e, t) {
            let { changes: n, fallbackContent: r, nonce: i } = t;
            return l(e, i, (e) => (!0 === e.copy_conversion_wake ? ("" === n ? null : n) : r));
        },
        p6: async function (e, t) {
            let n,
                { ticket: l, baseUrl: u } = await (0, i.dv)(e),
                a = new r.u();
            try {
                return await new Promise((e) => {
                    let r = !1,
                        i = !1;
                    function o(t) {
                        r || ((r = !0), e(t));
                    }
                    function s() {
                        if (!i) {
                            i = !0;
                            try {
                                a.sendPublish();
                            } catch {
                                o("failed");
                            }
                        }
                    }
                    ((n = setTimeout(() => o("failed"), 3e5)),
                        a.open({
                            url: u,
                            ticket: l,
                            onEvent: (e) => {
                                if ("hello" === e.type && null == t) s();
                                else if ("history" !== e.type || null == t || i)
                                    "step" === e.type &&
                                        "publish_result" === e.kind &&
                                        o(!0 === e.ok ? "published" : "failed");
                                else {
                                    let n = (function (e, t, n) {
                                        let r = `(project ${t}).`,
                                            i = -1;
                                        for (let t = e.length - 1; t >= 0; t -= 1) {
                                            let n = e[t];
                                            if ("user" === n.role && n.content.trim().endsWith(r)) {
                                                i = t;
                                                break;
                                            }
                                        }
                                        if (i < 0) return "pending";
                                        let l = !1;
                                        for (let t = i + 1; t < e.length; t += 1) {
                                            let n = e[t];
                                            if (
                                                "assistant" === n.role &&
                                                ((l = !0),
                                                null != n.source_sha && null == n.clarification && null == n.proposal)
                                            )
                                                return "deployed";
                                        }
                                        return null != n ? "pending" : l ? "not_deployed" : "pending";
                                    })(e.messages, t, e.active_turn_id);
                                    "deployed" === n ? s() : o(n);
                                }
                            },
                            onClose: () => o("failed"),
                        }));
                });
            } catch {
                return "failed";
            } finally {
                (clearTimeout(n), a.close());
            }
        },
        so: function (e, t, n) {
            return l(e, n, () => t);
        },
    },
);
