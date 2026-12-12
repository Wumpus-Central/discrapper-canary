r.d(t, { A: () => c });
var n = r(582128),
    l = r(855986),
    a = r(73153);
let s = { dismissedNoteIds: [] },
    i = s;
class o extends l.Ay.PersistedStore {
    static displayName = "ConjurePatchNoteDismissStore";
    static persistKey = "ConjurePatchNoteDismiss";
    initialize(e) {
        i = e ?? s;
    }
    getState() {
        return i;
    }
    isDismissed(e) {
        return i.dismissedNoteIds.includes(e);
    }
}
let d = new o(a.h, {
    CONJURE_PATCH_NOTE_DISMISS: function (e) {
        let { noteId: t } = e;
        return !i.dismissedNoteIds.includes(t) && ((i = { dismissedNoteIds: [...i.dismissedNoteIds, t] }), !0);
    },
});
function c() {
    let e = n.useMemo(() => [], []);
    return (0, l.bG)([d], () => e.find((e) => !d.isDismissed(e.id)) ?? null, [e]);
}
