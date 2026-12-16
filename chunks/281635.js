s.d(t, { A: () => u });
var r = s(582128),
    l = s(855986),
    i = s(73153);
let n = { dismissedNoteIds: [] },
    a = n;
class d extends l.Ay.PersistedStore {
    static displayName = "ConjurePatchNoteDismissStore";
    static persistKey = "ConjurePatchNoteDismiss";
    initialize(e) {
        a = e ?? n;
    }
    getState() {
        return a;
    }
    isDismissed(e) {
        return a.dismissedNoteIds.includes(e);
    }
}
let o = new d(i.h, {
    CONJURE_PATCH_NOTE_DISMISS: function (e) {
        let { noteId: t } = e;
        return !a.dismissedNoteIds.includes(t) && ((a = { dismissedNoteIds: [...a.dismissedNoteIds, t] }), !0);
    },
});
function u() {
    let e = r.useMemo(() => [], []);
    return (0, l.bG)([o], () => e.find((e) => !o.isDismissed(e.id)) ?? null, [e]);
}
