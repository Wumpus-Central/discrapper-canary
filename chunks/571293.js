var i = n(855986),
    a = n(73153);
class r extends i.Ay.Store {
    static displayName = "NativeMarkdownLoadFailureStore";
    failure = null;
    visibleNoticeCount = 0;
    getFailure() {
        return this.failure;
    }
    setFailure(e) {
        this.failure !== e && ((this.failure = e), this.emitChange());
    }
    isNoticeVisible() {
        return this.visibleNoticeCount > 0;
    }
    registerVisibleNotice() {
        return (
            this.visibleNoticeCount++,
            1 === this.visibleNoticeCount && this.emitChange(),
            () => {
                (this.visibleNoticeCount--, 0 === this.visibleNoticeCount && this.emitChange());
            }
        );
    }
}
let s = new r(a.h);
n.d(t, {}, { A: s });
