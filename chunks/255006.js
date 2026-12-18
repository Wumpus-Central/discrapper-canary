let r = { first: "In channel", thread: "In a thread", private: "In a private thread" };
t.d(
    a,
    {},
    {
        U8: r,
        s4: function (e) {
            return [
                {
                    value: "first",
                    name: r.first,
                    desc: "Post your prompt after @Cap in the channel; Cap starts a thread from it.",
                },
                {
                    value: "thread",
                    name: r.thread,
                    desc: "Cap opens a thread first; your prompt is posted inside, so the channel only shows the thread.",
                },
                {
                    value: "private",
                    name: r.private,
                    desc:
                        null == e
                            ? "Configure the private-thread command to start a private conversation."
                            : `Cap opens a private thread via /${e} and invites you; your prompt is posted inside.`,
                    disabled: null == e,
                },
            ];
        },
        vD: { first: "Send in channel", thread: "Send in thread", private: "Send privately" },
    },
);
