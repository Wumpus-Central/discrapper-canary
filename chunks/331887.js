let i;
var r = n(855986),
    l = n(73153);
let s = !1;
class a extends r.Ay.Store {
    static displayName = "DataHarvestStore";
    get harvestType() {
        return i;
    }
    get requestingHarvest() {
        return s;
    }
}
let o = new a(l.h, {
    CONNECTION_OPEN: function () {
        i = void 0;
    },
    UPDATE_DATA_HARVEST_TYPE: function (e) {
        let { harvestType: t } = e;
        ((s = !1), (i = t));
    },
    LOAD_DATA_HARVEST_TYPE_START: function () {
        s = !0;
    },
    LOAD_DATA_HARVEST_TYPE_FAILURE: function () {
        s = !1;
    },
    LOGOUT: function () {
        ((s = !1), (i = null));
    },
});
n.d(t, {}, { A: o });
