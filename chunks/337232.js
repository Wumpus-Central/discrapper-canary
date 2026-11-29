var r = n(736553),
    i = n(382541);
n.d(
    t,
    {},
    {
        s: async function (e, t, n) {
            let u,
                { ticket: l, baseUrl: a } = await (0, i.dv)(e),
                s = new r.u();
            try {
                await new Promise((e, r) => {
                    ((u = setTimeout(() => r(Error("Timed out sending the message")), 2e4)),
                        s.open({
                            url: a,
                            ticket: l,
                            onEvent: (i) => {
                                if ("hello" === i.type)
                                    try {
                                        s.sendUserMessage(t, n);
                                    } catch (e) {
                                        r(e);
                                    }
                                else
                                    "user_message" === i.type && i.nonce === n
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
                (clearTimeout(u), s.close());
            }
        },
    },
);
