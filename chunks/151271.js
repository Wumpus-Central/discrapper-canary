var n = s(277057),
    l = s.n(n),
    i = s(537812),
    r = s(882035),
    o = s(121894),
    a = s(698279);
let h = Object.freeze({
        activeView: null,
        lastActiveView: null,
        activeViewType: null,
        activeChannelId: null,
        showEmojiPacks: !1,
        searchQuery: "",
        isSearchSuggestion: !1,
        pickerId: (function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "uid_";
            return l()(e);
        })(),
        isNitroLockedSectionVisible: !1,
        areOnlyNitroLockedSectionsVisible: !1,
    }),
    c = (0, r.h)()(
        (0, i.Zr)((e, t) => h, {
            name: "expression-picker-last-active-view",
            partialize: (e) => ({ lastActiveView: e.lastActiveView }),
        }),
    );
function d(e, t, s, n) {
    (0, o.r)(() =>
        c.setState({
            activeView: e,
            activeViewType: t,
            activeChannelId: s,
            showEmojiPacks: n?.showEmojiPacks ?? !1,
            showSelectedEmojiPackId: n?.showSelectedEmojiPackId,
            lastActiveView: c.getState().activeView,
        }),
    );
}
function u(e, t) {
    let s = c.getState();
    (void 0 !== e && e !== s.activeViewType) ||
        (void 0 !== t && t !== s.activeChannelId) ||
        (null !== s.activeView &&
            (0, o.r)(() =>
                c.setState({
                    activeView: null,
                    activeViewType: null,
                    activeChannelId: null,
                    showEmojiPacks: !1,
                    showSelectedEmojiPackId: void 0,
                    lastActiveView: s.activeView,
                }),
            ));
}
s.d(
    t,
    {},
    {
        RQ: c,
        Ri: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            (0, o.r)(() => c.setState({ searchQuery: e, isSearchSuggestion: t }));
        },
        U: function (e) {
            (0, o.r)(() =>
                c.setState({
                    activeView: e,
                    lastActiveView: c.getState().activeView,
                    showEmojiPacks: !1,
                    showSelectedEmojiPackId: void 0,
                }),
            );
        },
        bf: d,
        ed: function (e, t) {
            let s = c.getState();
            null == s.activeView
                ? d(s.lastActiveView ?? a.kx.EMOJI, e, t)
                : s.activeViewType !== e || s.activeChannelId !== t
                  ? d(s.activeView, e, t)
                  : u();
        },
        ke: function (e) {
            (0, o.r)(() => c.setState({ showEmojiPacks: e, showSelectedEmojiPackId: void 0 }));
        },
        r$: function (e, t, s) {
            let n = c.getState();
            n.activeView === e && n.activeViewType === t && n.activeChannelId === s ? u() : d(e, t, s);
        },
        v8: u,
    },
);
