(n(321073), n(938796));
var i = n(665260),
    r = n(873298),
    a = n(155718),
    s = n(865116),
    l = n(427930),
    o = n(734057),
    d = n(596344),
    u = n(994500),
    c = n(287809),
    _ = n(403362),
    E = n(930125),
    f = n(705833),
    A = n(811602),
    h = n(630986);
function I() {
    return Object.values(A.Jn).filter((e) => null == e.isEligible || e.isEligible?.());
}
function p(e) {
    let { channelId: t, authorId: n } = D(e);
    return null == t || null == e
        ? A.LO.NONE
        : (function (e, t) {
              let n = c.default.getCurrentUser();
              if (null == n || t === n.id) return A.LO.NONE;
              let i = y(e, t, [o.A, u.A]);
              return null == i ? A.LO.NONE : m(i);
          })(t, n);
}
function m(e) {
    let t = I();
    return null == e
        ? A.LO.NONE
        : O(t.map((t) => (b(t.getUserSettingsWithDefaults()[e]) ? t.harmType : null)).filter(_.Vq));
}
function g(e, t) {
    if (t === A.LO.NONE || null == e) return !1;
    if (
        e.attachments?.some((e) => S({ type: E.D.Attachment, media: e }, t).length > 0) ||
        e.embeds?.some((e) => S({ type: E.D.Embed, media: e }, t).length > 0) ||
        T(e).some((e) => S({ type: E.D.GenericMedia, media: e }, t).length > 0)
    )
        return !0;
    let n = null;
    if (
        ("messageSnapshots" in e ? (n = e.messageSnapshots) : "message_snapshots" in e && (n = e.message_snapshots),
        null == n || 0 === n.length)
    )
        return !1;
    for (let e of n) if (g(e.message, t)) return !0;
    return !1;
}
function T(e) {
    let t = [];
    if ((null != e.components && t.push(...(0, h.A)(e.components)), null != e.embeds))
        for (let n of e.embeds) null != n.components && t.push(...(0, h.A)(n.components));
    return t;
}
function S(e, t) {
    if (t === A.LO.NONE) return [];
    let n = R(t);
    return 0 === n.length ? [] : n.filter((t) => C(t, e)).map((e) => A.Jn[e].obscureReason);
}
function N(e, t) {
    var n, i, r, a, l, o, d;
    if (t === A.LO.NONE || s.Ay.get("explicit_media_redaction_ignore_pending_scan")) return !1;
    let u = R(t);
    if (0 === u.length) return !1;
    switch (e.type) {
        case E.D.Embed:
            return (
                (n = e.media),
                !(
                    0 === (i = u).length ||
                    null == n ||
                    0 === i.filter((e) => !C(e, { type: E.D.Embed, media: n })).length ||
                    ("video" in n && null != n.video && n.video?.width === 0 && n.video?.height === 0) ||
                    ("thumbnail" in n &&
                        null != n.thumbnail &&
                        n.thumbnail?.width === 0 &&
                        n.thumbnail?.height === 0) ||
                    ("image" in n && null != n.image && n.image?.width === 0 && n.image?.height === 0) ||
                    ("images" in n && n.images?.some((e) => null != e && 0 === e.width && 0 === e.height))
                ) &&
                    L(
                        null != (r = n).content_scan_version
                            ? r.content_scan_version
                            : null != r.contentScanVersion || null != r.contentScanVersion
                              ? r.contentScanVersion
                              : null,
                        i,
                    )
            );
        case E.D.Attachment:
            return (
                (a = e.media),
                0 !== (l = u).length &&
                    0 !== l.filter((e) => !C(e, { type: E.D.Attachment, media: a })).length &&
                    L(a.content_scan_version ?? a.contentScanVersion, l)
            );
        case E.D.GenericMedia:
            return (
                (o = e.media),
                0 !== (d = u).length &&
                    0 !== d.filter((e) => !C(e, { type: E.D.GenericMedia, media: o })).length &&
                    L(o.contentScanMetadata?.version, d)
            );
        default:
            return !1;
    }
}
function C(e, t) {
    if (null == e) return !1;
    let n = A.Jn[e];
    if (null != n.devSettingKey && s.Ay.get(n.devSettingKey)) return !0;
    switch (t.type) {
        case E.D.Embed:
            return (0, i.Lt)(t.media.flags ?? 0, n.embedFlag);
        case E.D.Attachment:
            return (0, i.Lt)(t.media.flags ?? 0, n.attachmentFlag);
        case E.D.GenericMedia:
            return (0, i.Lt)(t.media.contentScanMetadata?.flags ?? 0, n.genericMediaFlag);
        default:
            return !1;
    }
}
function O(e) {
    let t = A.LO.NONE;
    for (let n of e)
        switch (n) {
            case A.kn.EXPLICIT:
                t |= A.LO.EXPLICIT;
                break;
            case A.kn.GORE:
                t |= A.LO.GORE;
                break;
            case A.kn.SELF_HARM:
                t |= A.LO.SELF_HARM;
        }
    return t;
}
function R(e) {
    if (e === A.LO.NONE) return [];
    let t = [];
    for (let n of I()) (e & n.bitmask) > 0 && t.push(n.harmType);
    return t;
}
function y(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [o.A, u.A],
        [i, r] = n,
        a = i.getChannel(e),
        s = c.default.getCurrentUser();
    return null == s || t === s.id || null == a
        ? null
        : a.isDM() || a.isGroupDM()
          ? null != t && r.getFriendIDs().includes(t)
              ? E.v.FRIEND_DM
              : E.v.NON_FRIEND_DM
          : E.v.GUILD;
}
function L(e, t) {
    let n = f.A.validContentScanVersion;
    return -1 !== e && (t.includes(A.kn.GORE) || t.includes(A.kn.SELF_HARM) ? null == e || e < n : null == e);
}
function b(e) {
    return null != e && [r.TO.BLOCK, r.TO.BLUR].includes(e);
}
function D(e) {
    let t = null,
        n = null;
    if (null == e) return { channelId: t, authorId: n };
    "channel_id" in e && (t = e.channel_id);
    let [i, r] =
        "messageReference" in e
            ? [e.messageReference, (0, l.A)(e)]
            : "message_reference" in e
              ? [e.message_reference, (0, l.m)(e)]
              : [];
    if (null != i && r) {
        if (null == i.message_id) return { channelId: t, authorId: n };
        let e = d.A.getMessage(i.channel_id, i.message_id);
        null != e && (n = e.author?.id);
    } else "author" in e ? (n = e.author?.id) : "author_id" in e && (n = e.author_id);
    return { channelId: t, authorId: n };
}
(n(961440),
    n.d(
        t,
        {},
        {
            $V: N,
            Fg: p,
            KM: function (e) {
                let t = p(e);
                return g(e, t);
            },
            LE: O,
            M: function (e) {
                let t = p(e);
                if (t === A.LO.NONE) return { attachmentIds: [], embedIds: [] };
                let n = e.attachments?.filter((e) => N({ type: E.D.Attachment, media: e }, t)),
                    i = e.embeds?.filter((e) => N({ type: E.D.Embed, media: e }, t));
                return {
                    attachmentIds: n?.map((e) => e.id).filter(Boolean) ?? [],
                    embedIds: i?.map((e, t) => `embed_${t}`).filter(Boolean) ?? [],
                };
            },
            O8: m,
            b: S,
            c2: y,
            f: b,
            gh: C,
            iu: T,
            ku: I,
            mS: function e(t, n) {
                let i = n ?? p(t);
                if (i === A.LO.NONE) return !1;
                if (
                    t.attachments?.some((e) => N({ type: E.D.Attachment, media: e }, i)) ||
                    t.embeds?.some((e) => N({ type: E.D.Embed, media: e }, i)) ||
                    T(t).some((e) => N({ type: E.D.GenericMedia, media: e }, i))
                )
                    return !0;
                let r = null;
                if (
                    ("messageSnapshots" in t
                        ? (r = t.messageSnapshots)
                        : "message_snapshots" in t && (r = t.message_snapshots),
                    null == r || 0 === r.length)
                )
                    return !1;
                for (let t of r) if (e(t.message, i)) return !0;
                return !1;
            },
            nx: D,
            qo: function (e, t) {
                if (t === A.LO.NONE) return !1;
                let n = R(t);
                return 0 !== n.length && n.filter((t) => C(t, e)).length > 0;
            },
            s9: function (e) {
                return !T(e).some((e) => e.loadingState === a.TD.LOADING);
            },
            y5: g,
        },
    ));
