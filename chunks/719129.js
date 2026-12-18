var i = n(386406),
    r = n(56562),
    a = n(787763),
    s = n(760751),
    l = n(287809),
    o = n(129230),
    d = n(723702),
    u = n(253400),
    c = n(9302),
    _ = n(652215);
let E = null;
async function f() {
    if (!(0, d.uF)()) return Promise.reject(Error("Hook is only available on Windows"));
    if ((0, c.Zi)()) return Promise.reject(Error("Hook module is too old"));
    await u.Ay.ensureModule("discord_hook");
    let e = await u.Ay.requireModule("discord_hook");
    return (
        (function (e) {
            if (null == e.setFlags) return;
            let t = 0,
                n = l.default.getCurrentUser();
            (null != n && n.isStaff() && (console.log("Hook: Enabling crash trigger."), (t |= 2)), e.setFlags(t));
        })(e),
        e
    );
}
n.d(
    t,
    {},
    {
        GH: function (e, t) {
            return f().then((n) => {
                let l = a.Ay.getGameForPID(e),
                    d = l?.name,
                    u = null != l ? s.A.findGame(l) : null,
                    c = null;
                return new Promise((s) => {
                    function l(e, n) {
                        (o.default.track(_.HAw.HOOK_RESULT, {
                            game_name: d,
                            game_id: null == u ? null : u.id,
                            success: n,
                            error: e,
                            ...t,
                        }),
                            null != c && (clearTimeout(c), (c = null)),
                            n ? s() : s((e = e ?? "Unknown hook error")));
                    }
                    let E = a.Ay.getOverlayOptionsForPID(e),
                        f = { ...r.gH, ...E, elevate: a.Ay.shouldElevateProcessForPID(e) };
                    null == f.allowHook || f.allowHook
                        ? ((c = setTimeout(() => {
                              (n.cancelAttachToProcess(e), l("Timed out waiting for hook response", !1));
                          }, 12e4)),
                          n.attachToProcess(e, f, l),
                          i.A.clearElevatedProcess())
                        : s("Hook is disabled for this game");
                });
            });
        },
        Vz: async function (e, t, n) {
            try {
                let i = await (async function () {
                    return null != E ? E : (E = await f());
                })();
                if (null != i.connect) return i.connect(e, t, n);
                return null;
            } catch {
                return null;
            }
        },
        c1: function (e) {
            return f().then((t) => {
                t.cancelAttachToProcess(e);
            });
        },
    },
);
