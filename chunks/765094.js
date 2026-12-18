(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162), n(321073));
var a = n(264880),
    s = n(278733);
let i = /^r_[a-z2-7]{8}$/;
function r(e) {
    if (e.includes("cap-res v1 "))
        for (let t of e.split(/\r?\n/)) {
            let e = /^(?:-# )?!?cap-res v1 (r_[a-z2-7]{8}) (\{.*\})\s*$/.exec(t);
            if (null != e) {
                if (new TextEncoder().encode(e[2]).length > 1024) return { id: e[1], json: e[2], value: void 0 };
                try {
                    return { id: e[1], json: e[2], value: JSON.parse(e[2]) };
                } catch {
                    return { id: e[1], json: e[2], value: void 0 };
                }
            }
        }
}
function l(e, t, n, a, s) {
    let i = n[t.id];
    if (
        null != i &&
        "pending" === i.status &&
        i.botId === a &&
        e.authorId === a &&
        e.channelId === i.channelId &&
        "" !== i.messageId &&
        !(s - i.createdAt >= 18e4) &&
        !(e.createdAt < i.createdAt) &&
        (null != e.replyTo ? e.replyTo === i.messageId : !(e.createdAt - i.createdAt > 6e5))
    )
        return { response: t, request: i };
}
n.d(
    t,
    {},
    {
        Bx: r,
        CH: function (e, t, n, a) {
            let s = n[t.id],
                i = s?.status === "timed_out" ? { [t.id]: { ...s, status: "pending" } } : n;
            return l(e, t, i, a, e.createdAt);
        },
        Io: l,
        Po: function (e, t, n) {
            if (!i.test(e) || !/^\d+$/.test(t)) throw Error("Invalid Cap request identity.");
            let s = {
                stackKey: n.stackKey,
                base: { pr: n.base.pr, title: n.base.title.slice(0, 120), branch: n.base.branch },
                members: n.members
                    .filter((e) => {
                        let { state: t } = e;
                        return "merged" !== t && "closed" !== t;
                    })
                    .slice(0, 20)
                    .map((e) => {
                        let { pr: t, title: n, branch: a, state: s, parent: i } = e;
                        return { pr: t, title: n.slice(0, 120), branch: a, state: s, parent: i };
                    }),
                ...(null == n.previousName ? {} : { previousName: n.previousName }),
            };
            return (0, a.yz)("name-stack", e, t, s);
        },
        WC: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : r(e),
                n = (0, s.d)(t?.value);
            return null == t || null == n ? void 0 : { id: t.id, ...n };
        },
        a: function (e) {
            var t;
            let n,
                s =
                    ((t = "name-stack"),
                    null == (n = /^<@!?(\d+)> !cap-req v1 (r_[a-z2-7]{8}) (name-stack|status-icon)(?:\n|$)/.exec(e)) ||
                    n[3] !== t
                        ? void 0
                        : { botId: n[1], id: n[2] });
            if (null == s || e.length > 16e3) return;
            let i = (0, a.qe)(e),
                r = /(?:^|\n)Payload:\s*\n```json\n([\s\S]*?)\n```/.exec(e)?.[1];
            try {
                let e = i ?? (null == r ? void 0 : JSON.parse(r));
                if (
                    null == e ||
                    "object" != typeof e ||
                    !("stackKey" in e) ||
                    "string" != typeof e.stackKey ||
                    !/^pr:[^/#]+\/[^/#]+#\d+$/.test(e.stackKey) ||
                    !("base" in e) ||
                    null == e.base ||
                    "object" != typeof e.base ||
                    !("pr" in e.base) ||
                    "number" != typeof e.base.pr ||
                    !Number.isSafeInteger(e.base.pr) ||
                    e.base.pr <= 0 ||
                    !("members" in e) ||
                    !Array.isArray(e.members) ||
                    e.members.length > 20
                )
                    return;
                let t = e.stackKey.slice(0, e.stackKey.lastIndexOf("#")),
                    n = [`${t}#${String(e.base.pr)}`];
                for (let a of e.members) {
                    if (
                        null == a ||
                        "object" != typeof a ||
                        !("pr" in a) ||
                        "number" != typeof a.pr ||
                        !Number.isSafeInteger(a.pr) ||
                        a.pr <= 0
                    )
                        return;
                    n.push(`${t}#${a.pr}`);
                }
                return { ...s, stackKey: e.stackKey, memberKeys: n };
            } catch {
                return;
            }
        },
        cp: 864e5,
        nP: function () {
            let e = crypto.getRandomValues(new Uint8Array(8));
            return `r_${Array.from(e, (e) => "abcdefghijklmnopqrstuvwxyz234567"[31 & e]).join("")}`;
        },
    },
);
