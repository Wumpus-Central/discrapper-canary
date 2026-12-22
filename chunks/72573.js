var i = n(158390),
    r = n(439372),
    a = n(626584),
    s = n(287809),
    l = n(927813),
    o = n(967535),
    d = n(773240),
    u = n(211824);
let c = new a.A("HexagonCampaignExpiredPerkRestoreManager"),
    _ = l.A.Millis.DAY,
    E = l.A.Millis.HOUR,
    f = 5 * l.A.Millis.MINUTE,
    A = l.A.Millis.HOUR;
class h extends r.A {
    checkTimeout = null;
    checkAt = null;
    isRestoring = !1;
    isRetryScheduled = !1;
    retryBackoff = new i.A(f, A);
    actions = {
        POST_CONNECTION_OPEN: () => this.handleRestoreTrigger(),
        CURRENT_USER_UPDATE: () => this.handleRestoreTrigger(),
    };
    _terminate() {
        (this.clearCheckTimeout(), (this.isRetryScheduled = !1), this.retryBackoff.succeed());
    }
    clearCheckTimeout() {
        (null != this.checkTimeout && (clearTimeout(this.checkTimeout), (this.checkTimeout = null)),
            (this.checkAt = null));
    }
    scheduleCheck(e) {
        (this.clearCheckTimeout(),
            null != e &&
                ((this.checkAt = Date.now() + e),
                (this.checkTimeout = setTimeout(() => {
                    ((this.checkTimeout = null), (this.checkAt = null), this.restoreExpiredPerks());
                }, e))));
    }
    handleRestoreTrigger() {
        var e;
        let t;
        if (this.isRetryScheduled) return;
        let n = Date.now(),
            i =
                ((e = s.default.getCurrentUser()?.premiumType),
                0 ===
                (t = Object.values(u.vB)
                    .map((t) => (0, o.cC)(t, e))
                    .filter((e) => e <= n)).length
                    ? null
                    : n - Math.max(...t));
        if (null != i && i < E) {
            let e = n - i + E;
            (null == this.checkAt || this.checkAt <= n || this.checkAt > e) &&
                this.scheduleCheck(Math.random() * (e - n));
            return;
        }
        this.restoreExpiredPerks();
    }
    restoreExpiredPerks = async () => {
        var e, t;
        let n;
        if (this.isRestoring) return;
        ((this.isRestoring = !0), (this.isRetryScheduled = !1));
        let i = !1;
        try {
            i = await (0, d.d_)([]);
        } catch (e) {
            c.warn(`Failed to restore expired Hexagon campaign perks: ${e}`);
        } finally {
            this.isRestoring = !1;
        }
        if (!i) {
            ((this.isRetryScheduled = !0), this.scheduleCheck(this.retryBackoff.fail()));
            return;
        }
        this.retryBackoff.succeed();
        let r =
            ((e = s.default.getCurrentUser()?.premiumType),
            (t = Date.now()),
            0 ===
            (n = Object.values(u.vB)
                .map((t) => (0, o.cC)(t, e))
                .filter((e) => e > t)).length
                ? null
                : Math.min(Math.min(...n) - t, _));
        this.scheduleCheck(null != r ? r + Math.random() * E : null);
    };
}
let I = new h();
n.d(t, {}, { Ay: I });
