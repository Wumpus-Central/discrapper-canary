var s = l(277057),
    n = l.n(s),
    i = l(537812),
    r = l(882035),
    o = l(121894),
    a = l(607180),
    c = l(698279);
let u = Object.freeze({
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
        (0, i.Zr)((e, t) => u, {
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
function m(e, t, l) {
    let s = h.getState();
    (void 0 !== e && e !== s.activeViewType) ||
        (void 0 !== t && t !== s.activeChannelId) ||
        (null !== s.activeView &&
            (null != l && (0, a.zl)(l),
            (0, o.r)(() =>
                h.setState({
                    activeView: null,
                    activeViewType: null,
                    activeChannelId: null,
                    showEmojiPacks: !1,
                    showSelectedEmojiPackId: void 0,
                    lastActiveView: s.activeView,
                }),
            )));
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
                ? d(l.lastActiveView ?? c.kx.EMOJI, e, t)
                : l.activeViewType !== e || l.activeChannelId !== t
                  ? d(l.activeView, e, t)
                  : m();
        },
        ke: function (e) {
            (0, o.r)(() => h.setState({ showEmojiPacks: e, showSelectedEmojiPackId: void 0 }));
        },
        r$: function (e, t, l) {
            let s = h.getState();
            s.activeView === e && s.activeViewType === t && s.activeChannelId === l
                ? m(void 0, void 0, "toggle")
                : d(e, t, l);
        },
        v8: m,
    },
);
