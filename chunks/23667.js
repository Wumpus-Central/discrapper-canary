var r = s(954687),
    a = s(409037);
class i extends a.c {
    create(e) {
        let { id: t, searchType: s, searchQuery: a } = e;
        this.cancel(t);
        let i = new r.MS(t, s, a);
        return (this.set(t, i), i);
    }
}
let n = new i();
s.d(t, {}, { A: n });
