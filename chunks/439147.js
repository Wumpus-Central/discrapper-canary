var t = a(620632),
    i = a(626584),
    n = a(152007),
    d = a(7909),
    l = a(734057),
    o = a(596344),
    u = a(217366),
    s = a(287809),
    c = a(661191),
    h = a(652215);
let A = new i.A("markUnread");
function p(e, r, a) {
    return t.Bo.post({
        url: h.Rsh.MESSAGE_ACK(e, r),
        body: { manual: !0, mention_count: a },
        oldFormErrors: !0,
        rejectWithError: !0,
    });
}
a.d(
    r,
    {},
    {
        A: async function (e, r) {
            let a = s.default.getCurrentUser();
            if (null == a) return;
            let t = o.A.getMessages(e),
                i = t
                    .toArray()
                    .filter((e) => 0 > c.default.compare(e.id, r))
                    .sort((e, r) => c.default.compare(e.id, r.id))
                    .reverse()[0],
                h = null == i ? c.default.atPreviousMillisecond(r) : i.id,
                f = 0;
            t.forAll((e) => {
                c.default.compare(e.id, h) > 0 && (0, u.Wm)(e, a) && f++;
            });
            let m = l.A.getChannel(e);
            (null != m &&
                m.isThread() &&
                (m.isArchivedThread() && (await d.A.unarchiveThread(m, !1)),
                n.A.hasJoined(e) || (await d.A.joinThread(m, "Mark Unread"))),
                A.log("Marking unread", { channelId: e, messageId: r }),
                p(e, h, f));
        },
        Q: p,
    },
);
