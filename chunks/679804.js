var i = n(734057),
    r = n(167093);
let a = new (class {
    filterTagIds;
    sortOrder;
    layouts = new Map();
    tagSetting;
    setFilterTagIds = (e) => {
        this.filterTagIds = e;
    };
    setSortOrder = (e) => {
        this.sortOrder = e;
    };
    setLayout = (e, t) => {
        this.layouts.set(e, t);
    };
    setTagSetting = (e) => {
        this.tagSetting = e;
    };
    getFilterTagIdsAnalytics = () => (null != this.filterTagIds ? Array.from(this.filterTagIds) : []);
    getSortOrderAnalytics = (e) => this.sortOrder ?? i.A.getChannel(e)?.getDefaultSortOrder();
    getLayoutAnalytics = (e) => {
        let t = i.A.getChannel(e);
        return null == t ? void 0 : (0, r.A)(t, this.layouts.get(e));
    };
    getTagSettingAnalytics = (e) => this.tagSetting ?? i.A.getChannel(e)?.getDefaultTagSetting();
})();
n.d(t, {}, { A: a });
