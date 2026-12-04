var s = l(277057),
    n = l.n(s),
    i = l(537812),
    r = l(882035),
    o = l(121894),
    a = l(698279);
let c = Object.freeze({
        activeView: null,
        lastActiveView: null,
        activeViewType: null,
        activeChannelId: null,
        showEmojiPacks: !1,
        searchQuery: "",
        isSearchSuggestion: !1,
        pickerId: (function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "uid_";
            return n()(e);
        })(),
        isNitroLockedSectionVisible: !1,
        areOnlyNitroLockedSectionsVisible: !1,
    }),
    h = (0, r.h)()(
        (0, i.Zr)((e, t) => c, {
            name: "expression-picker-last-active-view",
            partialize: (e) => ({ lastActiveView: e.lastActiveView }),
        }),
    );
function d(e, t, l, s) {
    (0, o.r)(() =>
        h.setState({
            activeView: e,
            activeViewType: t,
            activeChannelId: l,
            showEmojiPacks: s?.showEmojiPacks ?? !1,
            showSelectedEmojiPackId: s?.showSelectedEmojiPackId,
            lastActiveView: h.getState().activeView,
        }),
    );
}
function u(e, t) {
    let l = h.getState();
    (void 0 !== e && e !== l.activeViewType) ||
        (void 0 !== t && t !== l.activeChannelId) ||
        (null !== l.activeView &&
            (0, o.r)(() =>
                h.setState({
                    activeView: null,
                    activeViewType: null,
                    activeChannelId: null,
                    showEmojiPacks: !1,
                    showSelectedEmojiPackId: void 0,
                    lastActiveView: l.activeView,
                }),
            ));
}
l.d(
    t,
    {},
    {
        RQ: h,
        Ri: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            (0, o.r)(() => h.setState({ searchQuery: e, isSearchSuggestion: t }));
        },
        U: function (e) {
            (0, o.r)(() =>
                h.setState({
                    activeView: e,
                    lastActiveView: h.getState().activeView,
                    showEmojiPacks: !1,
                    showSelectedEmojiPackId: void 0,
                }),
            );
        },
        bf: d,
        ed: function (e, t) {
            let l = h.getState();
            null == l.activeView
                ? d(l.lastActiveView ?? a.kx.EMOJI, e, t)
                : l.activeViewType !== e || l.activeChannelId !== t
                  ? d(l.activeView, e, t)
                  : u();
        },
        ke: function (e) {
            (0, o.r)(() => h.setState({ showEmojiPacks: e, showSelectedEmojiPackId: void 0 }));
        },
        r$: function (e, t, l) {
            let s = h.getState();
            s.activeView === e && s.activeViewType === t && s.activeChannelId === l ? u() : d(e, t, l);
        },
        v8: u,
    },
);
