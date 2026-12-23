(n(321073), n(667532));
var i = n(91242),
    r = n(112420),
    a = n(276983),
    s = n(908276),
    l = n(17742),
    o = n(754027),
    d = n(652215);
function u(e) {
    return "string" == typeof e && "" !== e ? e : void 0;
}
let c = {
    [d.e$_.OPEN_CONTEXT_MENU]: (e) =>
        "custom" !== e.args.type
            ? { result: { opened: !0 }, answered: "opened, no selection to make" }
            : {
                  result: { opened: !0, selected_id: null },
                  answered: "dismissed",
                  options: (function e(t) {
                      let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                      if (!Array.isArray(t)) return n;
                      for (let i of t) {
                          if (n.length >= 40) break;
                          if (null == i || "object" != typeof i) continue;
                          let t = u(i.id);
                          (null != t && n.push(t), e(i.items, n));
                      }
                      return n;
                  })(e.args.items),
              },
    [d.e$_.SHOW_CONFIRM_MODAL]: (e) => ({
        result: "confirm" === e.args.type ? { confirmed: !1 } : { acknowledged: !1 },
        answered: "dismissed",
        subject: u(e.args.title),
    }),
    [d.e$_.OPEN_EXTERNAL_LINK]: (e) => ({
        result: { opened: !1 },
        answered: "cancelled \u2014 an agent may not open external links",
        subject: u(e.args.url),
    }),
    [d.e$_.SHARE_CONTENT]: (e) => ({
        result: { success: !1, didCopyLink: !1, didSendMessage: !1 },
        answered: "closed without sharing \u2014 an agent may not send a message for the user",
        subject: u(e.args.preview_title) ?? u(e.args.content),
    }),
    [d.e$_.REQUEST_DEVICE_PERMISSIONS]: (e) => {
        let t = Array.isArray(e.args.permissions) ? e.args.permissions.filter((e) => "string" == typeof e) : [];
        return {
            result: { permissions: t.map((e) => ({ permission: e, state: "denied" })) },
            answered: "denied; an agent may not grant device access",
            options: t,
        };
    },
    [d.e$_.CAPTURE_SCREEN]: () => ({
        result: { status: "permission_denied" },
        answered: "denied; an agent may not capture the screen",
    }),
    [d.e$_.GET_LOCAL_CLIPS]: () => ({
        result: { status: "permission_denied", clips: [] },
        answered: "denied; an agent may not read local clips",
    }),
    [d.e$_.REQUEST_LOCAL_CLIPS_ACCESS]: () => ({
        result: { status: "permission_denied" },
        answered: "denied; an agent may not grant local clips access",
    }),
    [d.e$_.READ_LOCAL_CLIP_VIDEO]: () => ({
        result: { status: "permission_denied" },
        answered: "denied; an agent may not read local clips",
    }),
    [d.e$_.CREATE_LOCAL_CLIP]: () => ({
        result: { status: "permission_denied" },
        answered: "denied; an agent may not save a clip for the user",
    }),
    [d.e$_.END_LOCAL_CLIPS_SESSION]: () => ({
        result: { status: "permission_denied" },
        answered: "denied; an agent may not end a Clips session for the user",
    }),
    [d.e$_.SAVE_LOCAL_CLIP_EXPORT]: () => ({
        result: { status: "permission_denied" },
        answered: "denied; an agent may not save local clips for the user",
    }),
    [d.e$_.SELECT_VOICE_CHANNEL]: (e) => ({
        result: null,
        answered: "not joined; an agent may not move the user in or out of voice",
        subject: u(e.args.channel_id),
    }),
    [d.e$_.OPEN_USER_PROFILE]: () => ({ result: { opened: !0 }, answered: "opened" }),
    [d.e$_.OPEN_USER_POPOUT]: () => ({ result: { opened: !0 }, answered: "opened" }),
    [d.e$_.OPEN_GAME_PROFILE]: () => ({ result: { opened: !0 }, answered: "opened" }),
    [d.e$_.SHOW_TOOLTIP]: () => ({ result: { shown: !0 }, answered: "shown" }),
    [d.e$_.HIDE_TOOLTIP]: () => ({ result: { hidden: !0 }, answered: "hidden" }),
    [d.e$_.OPEN_MEDIA_VIEWER]: () => ({ result: { opened: !0 }, answered: "opened" }),
    [d.e$_.SHOW_TOAST]: () => ({ result: { shown: !0 }, answered: "shown" }),
    [d.e$_.OPEN_INVITE_DIALOG]: () => ({ result: void 0, answered: "opened" }),
    [d.e$_.OPEN_SHARE_MOMENT_DIALOG]: () => ({ result: void 0, answered: "opened" }),
};
Object.keys(c);
let _ = { drain: () => [], end: () => {}, iframeId: null },
    E = [];
function f(e) {
    let t = E.find((t) => t.iframeId === e.iframeId),
        n =
            (function (e) {
                if (e.cmd !== d.e$_.CAPTURE_SCREEN && e.cmd !== d.e$_.GET_DEVICE_PERMISSIONS) return null;
                let t = i.A.getFrameByIframeId(e.iframeId);
                if (null == t || !(0, o.UT)(t)) return null;
                let { applicationId: n } = t;
                return (0, l.fX)(n)
                    ? e.cmd === d.e$_.CAPTURE_SCREEN
                        ? { result: (0, l.ng)(n), answered: "returned the selected game capture" }
                        : {
                              result: {
                                  permissions: a.jQ.map((e) =>
                                      "screen_capture" === e ? { permission: e, state: "granted" } : (0, s.Cp)(n, e),
                                  ),
                              },
                              answered: "screen capture allowed for the selected game capture",
                          }
                    : null;
            })(e) ?? (null != t ? (c[e.cmd]?.(e) ?? null) : null);
    if (null == n) return null;
    let { result: r, answered: u, options: _, subject: f } = n;
    return (
        null != t &&
            e.cmd !== d.e$_.GET_DEVICE_PERMISSIONS &&
            t.recorded.length < 20 &&
            t.recorded.push({
                command: e.cmd,
                answered: u,
                ...(null != _ && _.length > 0 ? { options: _ } : {}),
                ...(null != f ? { subject: f } : {}),
            }),
        { result: r }
    );
}
let A = 0;
function h() {
    (0, r.C)(E.length > 0 || A > 0 ? f : null);
}
n.d(
    t,
    {},
    {
        L0: function () {
            (A++, h());
            let e = !1;
            return () => {
                e || ((e = !0), A--, h());
            };
        },
        uE: function (e, t) {
            if (null == e) return _;
            let n = { iframeId: e, recorded: [] };
            return (
                t?.beneathBatches === !0 ? E.push(n) : E.unshift(n),
                h(),
                {
                    iframeId: e,
                    drain: () => n.recorded.splice(0, n.recorded.length),
                    end: () => {
                        let e = E.indexOf(n);
                        -1 !== e && (E.splice(e, 1), h());
                    },
                }
            );
        },
    },
);
