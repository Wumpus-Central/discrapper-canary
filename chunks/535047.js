(r(321073), r(134528), r(947204));
var s = r(243281);
r.d(
    t,
    {},
    {
        n: function (e) {
            let t = { reviews: [], activityTimes: [], activityCount: 0, trashed: !1 };
            for (let r of e) {
                let e = (function (e) {
                        let t = /<t:(\d+)(?::[a-zA-Z])?>/.exec(e)?.[1];
                        return null == t ? void 0 : 1e3 * Number(t);
                    })(r),
                    n = (0, s.XG)(r),
                    a = /<@!?(\d{17,20})>/.exec(r)?.[1];
                (/^(?:In trash|Moved to trash)\b/.test(r) && (t.trashed = !0),
                    /^In review\b/.test(r) && (t.requestedAt = e),
                    /^(Approved|Changes requested)\b/.test(r) &&
                        ((t.verdictAt = e), null != n.actor && (t.verdictActor = n.actor)));
                let l = r.replace(/^<t:\d+(?::[a-zA-Z])?>\s*/, ""),
                    i = /^Published v(\d+)\b/.exec(l);
                if (null != i && Number(i[1]) >= (t.publishedRevision ?? 0)) {
                    ((t.publishedRevision = Number(i[1])), (t.publishedAt = e));
                    let r = /^Published v\d+ by (.+?)(?:\s+via Cap|\s*\xb7|$)/.exec(l)?.[1];
                    ((t.publishedActor = null == r ? void 0 : (0, s.xJ)(r)),
                        (t.publishedViaCap = /\bvia Cap\b/.test(l)));
                }
                let u = /^(Got |Cap is working on |Done in v(\d+) for |Cap replied to )(.+?)(?:\s*\xb7|$)/.exec(r);
                (null != u &&
                    /\breview\b/.test(u[3]) &&
                    (t.feedback = {
                        ...n,
                        state: u[1].startsWith("Got") ? "received" : u[1].startsWith("Cap is") ? "working" : "done",
                        userId: a,
                        at: e,
                        revision: null == u[2] ? void 0 : Number(u[2]),
                    }),
                    /^<t:\d+(?::[a-zA-Z])?>\s+/.test(r) &&
                        (t.activityCount++,
                        null != e && t.activityTimes.push(e),
                        null != e &&
                            null != n.actor &&
                            /^<t:\d+(?::[a-zA-Z])?>\s+(?:Review submitted|Approved|Changes requested)\b/.test(r) &&
                            !/\bvia Cap\b/.test(r) &&
                            t.reviews.push({ ...n, ...(null == a ? {} : { userId: a }), at: e }),
                        null != n.actor &&
                            /^<t:\d+(?::[a-zA-Z])?>\s+(?:Approved|Changes requested)\b/.test(r) &&
                            !/\bvia Cap\b/.test(r) &&
                            (t.verdictActor = n.actor)));
            }
            return t;
        },
        s: function (e, t) {
            let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
                s = e.reviewEvidence;
            if (s?.trashed) return { label: "In trash", needsReview: !1 };
            if (null == e.reviewState || "none" === e.reviewState) return { label: "No open review", needsReview: !1 };
            let n = Math.max(
                    s?.requestedAt ?? 0,
                    s?.publishedAt ?? 0,
                    s?.verdictAt ?? 0,
                    ...(s?.reviews.map((e) => {
                        let { at: t } = e;
                        return t;
                    }) ?? []),
                ),
                a = s?.feedback;
            if (
                a?.state === "working" &&
                null != a.at &&
                r >= a.at &&
                r - a.at <= 72e5 &&
                ("in_review" === e.reviewState || s?.verdictAt != null) &&
                a.at >= n
            )
                return { label: "Cap working", needsReview: !1 };
            if ("approved" === e.reviewState) return { label: "Approved", needsReview: !1 };
            if ("changes_requested" === e.reviewState) return { label: "Changes requested", needsReview: !1 };
            let l =
                    null != s && s.reviews.length > 0
                        ? Math.max(
                              ...s.reviews.map((e) => {
                                  let { at: t } = e;
                                  return t;
                              }),
                          )
                        : a?.state === "received" || (a?.state === "done" && null == a.revision)
                          ? a.at
                          : void 0,
                i = Math.max(s?.requestedAt ?? 0, s?.publishedAt ?? 0),
                u = a?.state === "done" ? a.revision : void 0,
                d = /^v(\d+)$/.exec(e.revision ?? "")?.[1],
                o = s?.publishedAt == null && null != u && null != d && u >= Number(d);
            return null != l && l >= i && !o
                ? { label: "Reviewed", needsReview: !1 }
                : a?.state === "working" && null != a.at && r - a.at > 72e5 && a.at >= i
                  ? { label: "No open review", needsReview: !1 }
                  : { label: "Needs review", needsReview: !0 };
        },
    },
);
