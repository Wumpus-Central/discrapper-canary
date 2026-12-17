var i = n(159001),
    u = n(780964),
    s = n(287809),
    r = n(729934);
n(652215);
var l = n(355097);
(n(836602),
    n.d(
        t,
        {},
        {
            B: function (e) {
                let { guild: t, scrollPosition: d, initialTab: a, analyticsLocations: o, isWYSIWYGEnabled: c } = e;
                if (c) {
                    let e = s.default.getCurrentUser();
                    if (null != e) {
                        let { openUserProfileModal: i } = n(100663);
                        i({ userId: e.id, guildId: t?.id, sourceAnalyticsLocations: o });
                        return;
                    }
                }
                (null != t && (0, i.V2)(t.id),
                    r.A.setState({ subsection: null != t ? l.Eq.GUILD : l.Eq.USER_PROFILE, scrollPosition: d }));
                {
                    let { openUserSettings: e } = n(766075);
                    e(u.WebUserSettings.PROFILE_PANEL, { analyticsLocations: o });
                }
            },
        },
    ));
