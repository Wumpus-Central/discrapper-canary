var o = a(477900);
a(582128);
var r = a(855986),
    n = a(663417),
    c = a(289873),
    l = a(614497),
    i = a(406810),
    d = a(628284),
    s = a(534890),
    x = a(285796),
    u = a(113494),
    h = a(825860),
    m = a(738188),
    I = a(290136),
    b = a(624479),
    p = a(834730),
    g = a(241524),
    N = a(775602),
    C = a(486020),
    R = a(914854),
    f = a(174380),
    E = a(542674),
    _ = a(916630),
    v = a(785967);
function k(e) {
    let t = (0, r.bG)([N.Ay], () => N.Ay.useReducedMotion),
        a = (0, g.A)("(prefers-reduced-motion: reduce)");
    return t || a
        ? (0, o.jsx)(n.RefreshIcon, { ...e })
        : (0, o.jsx)(c.y, {
              type: c.y.Type.SPINNING_CIRCLE_SIMPLE,
              className: v.u1,
              itemClassName: v.pu,
              "aria-hidden": !0,
              "data-cap-status-animated": !0,
          });
}
let A = {
    [_.x.STARTING_UP]: { Icon: i.ClockIcon, color: "text-muted", label: "Starting up" },
    [_.x.TYPING]: {
        Icon: function () {
            return (0, o.jsx)(l.o, { dotRadius: 2, themed: !0 });
        },
        color: "text-muted",
        label: "Cap is typing\u2026",
    },
    [_.x.WAITING_ON_CAP]: { Icon: i.ClockIcon, color: "text-muted", label: "Waiting on Cap" },
    closed: { Icon: d.CircleCheckIcon, color: "text-muted", label: "Closed" },
    [_.x.WORKING]: { Icon: k, color: "text-brand", label: E.Qb.working },
    [_.x.TESTING]: { Icon: k, color: "text-brand", label: E.Qb.testing },
    [_.x.NEEDS_REVIEW]: { Icon: s.ChatIcon, color: "text-brand", label: E.Qb.needs_review },
    [_.x.WAITING_ON_CI]: { Icon: i.ClockIcon, color: "text-feedback-warning", label: E.Qb.waiting_on_ci },
    [_.x.DRAFT_PR]: { Icon: R.bD, color: "text-muted", label: E.Qb.draft_pr },
    [_.x.MERGE_READY]: { Icon: d.CircleCheckIcon, color: "text-feedback-positive", label: E.Qb.merge_ready },
    [_.x.ERROR]: { Icon: x.CircleXIcon, color: "text-feedback-critical", label: E.Qb.error },
    [_.x.MERGED]: { ...(0, f.a)("merged"), label: E.Qb.merged },
    [_.x.PAUSED]: { Icon: u.PauseIcon, color: "text-muted", label: E.Qb.paused },
    [_.x.FIRING]: { Icon: h.FireIcon, color: "text-feedback-critical", label: E.Qb.firing },
    [_.x.WARNING]: { Icon: m.WarningIcon, color: "text-feedback-warning", label: E.Qb.warning },
    [_.x.UNCLEAR]: { Icon: I.CircleQuestionIcon, color: "text-muted", label: E.Qb.unclear },
    [_.x.RESOLVED]: { Icon: d.CircleCheckIcon, color: "text-feedback-positive", label: E.Qb.resolved },
    [_.x.DUPLICATE]: { Icon: b.CopyIcon, color: "text-muted", label: E.Qb.duplicate },
    [_.x.UNKNOWN]: {
        Icon: function (e) {
            let { size: t, color: a } = e;
            return (0, o.jsx)("svg", {
                width: "md" === t ? 24 : 16,
                height: "md" === t ? 24 : 16,
                viewBox: "0 0 16 16",
                fill: "none",
                stroke: a,
                "aria-hidden": !0,
                children: (0, o.jsx)("circle", {
                    cx: "8",
                    cy: "8",
                    r: "5.5",
                    strokeWidth: "1.5",
                    strokeDasharray: "2 2",
                }),
            });
        },
        color: "text-muted",
        label: "No status",
    },
};
function w(e, t) {
    return e === _.x.UNKNOWN && null != t ? "Unrecognized status" : A[e].label;
}
function O(e) {
    let { emoji: t, customId: a, header: r } = e;
    return null != a
        ? (0, o.jsx)("img", { className: v.oN, src: (0, C._O)({ id: a, animated: !1, size: r ? 24 : 16 }), alt: "" })
        : (0, o.jsx)(p.E, {
              tag: "span",
              variant: r ? "body-lg/normal" : "body-md/normal",
              color: "none",
              children: t,
          });
}
(_.x.DRAFT_PR,
    _.x.UNKNOWN,
    _.x.MERGE_READY,
    _.x.MERGED,
    _.x.ERROR,
    _.x.WAITING_ON_CI,
    _.x.ERROR,
    a.d(
        t,
        {},
        {
            DK: w,
            Od: function (e, t) {
                return e === _.x.UNKNOWN && null != t
                    ? `Thread title starts with ${t}, which isn't a known Cap status`
                    : w(e);
            },
            am: function (e) {
                let { status: t, statusEmoji: a, statusEmojiId: r, header: n = !1, muted: c = !1 } = e,
                    l = A[t],
                    i = l.Icon;
                return (0, o.jsx)("span", {
                    className: v.Kk,
                    "data-cap-status": t,
                    "data-cap-status-color": c ? "text-muted" : l.color,
                    "data-cap-status-header": n || void 0,
                    "aria-hidden": !0,
                    children:
                        t === _.x.UNKNOWN && null != a
                            ? (0, o.jsx)(O, { emoji: a, customId: r, header: n })
                            : (0, o.jsx)(i, { size: n ? "md" : "xs", color: "currentColor" }),
                });
            },
            rW: A,
            ro: function (e) {
                return "running" === e
                    ? _.x.WORKING
                    : "completed" === e
                      ? _.x.MERGE_READY
                      : "failed" === e
                        ? _.x.ERROR
                        : "waiting" === e
                          ? _.x.WAITING_ON_CI
                          : _.x.UNKNOWN;
            },
        },
    ));
