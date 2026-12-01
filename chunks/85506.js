var i = n(855986),
    r = n(73153),
    a = n(653868);
let s = new Map();
class l extends i.Ay.Store {
    static displayName = "GameOrganizationCharacterEligibilityStore";
    getCharacters(e) {
        return s.get(e) ?? null;
    }
}
let o = new l(r.h, {
    GAME_ORGANIZATION_CHARACTER_ELIGIBILITY_FETCH_SUCCESS: function (e) {
        let { code: t, characters: n } = e;
        (s = new Map(s)).set(t, n.map(a.w6));
    },
    LOGOUT: function () {
        if (0 === s.size) return !1;
        s = new Map();
    },
});
n.d(t, {}, { A: o });
