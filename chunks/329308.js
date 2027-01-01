var i,
    r = n(315069),
    a = n(718446),
    s = n(652215),
    l = n(577090),
    o = n(355097),
    d =
        (((i = d || {}).SHOP = "SHOP"),
        (i.SHOP_ORBS_TAB = "SHOP_ORBS_TAB"),
        (i.NITRO_HOME = "NITRO_HOME"),
        (i.QUEST_HOME = "QUEST_HOME"),
        (i.QUEST_ORBS = "QUEST_ORBS"),
        (i.APPS_HOME = "APPS_HOME"),
        (i.SETTINGS = "SETTINGS"),
        (i.PLAYGROUND = "PLAYGROUND"),
        (i.CONJURE_HOME = "CONJURE_HOME"),
        (i.CONJURE_PROJECT = "CONJURE_PROJECT"),
        i);
class u extends r.A {
    id;
    path;
    type;
    label;
    collectionId;
    projectId;
    IconComponent;
    static fromConjureProject(e, t, n) {
        return new u({ path: t, label: n, projectId: e, type: "CONJURE_PROJECT" });
    }
    static fromType(e, t, n, i, r) {
        switch (e) {
            case "SHOP":
                return new u({ path: s.BVt.COLLECTIBLES_SHOP, type: "SHOP" });
            case "NITRO_HOME":
                return new u({ path: s.BVt.NITRO_HOME, type: "NITRO_HOME" });
            case "QUEST_HOME":
                return new u({ path: s.BVt.QUEST_HOME, type: "QUEST_HOME" });
            case "APPS_HOME":
                return new u({ path: s.BVt.GLOBAL_DISCOVERY_APPS, type: "APPS_HOME" });
            case "SETTINGS":
                return new u({ path: t ?? (0, a.T)(o.od.ACCOUNT), label: n, type: "SETTINGS" });
            case "PLAYGROUND":
                return new u({ path: t ?? s.BVt.APP, type: "PLAYGROUND", label: n, collectionId: i, IconComponent: r });
            case "SHOP_ORBS_TAB":
                return new u({ path: s.BVt.COLLECTIBLES_SHOP, type: "SHOP_ORBS_TAB" });
            case "QUEST_ORBS":
                return new u({ path: `${s.BVt.QUEST_HOME}?filter=${l.BQ.VIRTUAL_CURRENCY}`, type: "QUEST_ORBS" });
            case "CONJURE_HOME":
                return new u({ path: t ?? s.BVt.CONJURE, label: n, type: "CONJURE_HOME" });
            case "CONJURE_PROJECT":
                return new u({ path: t ?? s.BVt.CONJURE, label: n, type: "CONJURE_PROJECT" });
            default:
                throw Error("Unhandled InAppNavigationType");
        }
    }
    constructor(e) {
        (super(),
            (this.id =
                null != e.projectId
                    ? `${e.type}_${e.projectId}`
                    : null != e.collectionId
                      ? `${e.type}_${e.collectionId}`
                      : e.type),
            (this.path = e.path),
            (this.type = e.type),
            (this.label = e.label),
            (this.collectionId = e.collectionId),
            (this.projectId = e.projectId),
            (this.IconComponent = e.IconComponent));
    }
}
n.d(t, {}, { SV: u, t1: d });
