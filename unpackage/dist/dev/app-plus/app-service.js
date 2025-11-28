if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  var main, receiver, filter;
  var _codeQueryTag = false;
  const _sfc_main$2 = {
    data() {
      return {
        scanCode: ""
      };
    },
    created: function(option) {
      this.initScan();
      this.startScan();
    },
    onHide: function() {
      this.stopScan();
    },
    destroyed: function() {
      this.stopScan();
    },
    methods: {
      initScan() {
        let _this = this;
        main = plus.android.runtimeMainActivity();
        var IntentFilter = plus.android.importClass("android.content.IntentFilter");
        filter = new IntentFilter();
        filter.addAction("com.seuic.scan");
        receiver = plus.android.implements("io.dcloud.feature.internal.reflect.BroadcastReceiver", {
          onReceive: function(context, intent) {
            plus.android.importClass(intent);
            let code = intent.getStringExtra("scannerdata");
            _this.queryCode(code);
          }
        });
      },
      startScan() {
        main.registerReceiver(receiver, filter);
      },
      stopScan() {
        main.unregisterReceiver(receiver);
      },
      queryCode: function(code) {
        if (_codeQueryTag)
          return false;
        _codeQueryTag = true;
        setTimeout(function() {
          _codeQueryTag = false;
        }, 150);
        var id = code;
        uni.$emit("scan", {
          code: id
        });
      }
    }
  };
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "content" });
  }
  const scan = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__scopeId", "data-v-95856581"], ["__file", "F:/TestPDA/common/scan/scan.vue"]]);
  const _sfc_main$1 = {
    components: {
      scan
    },
    data() {
      return {
        title: "Hello"
      };
    },
    onLoad() {
    },
    onShow() {
      uni.$off("scan");
      uni.$on("scan", function(data) {
        formatAppLog("log", "at pages/index/index.vue:30", "接收的条码数据：" + data.code);
      });
    },
    methods: {
      phone() {
        uni.scanCode({
          success: function(res) {
            formatAppLog("log", "at pages/index/index.vue:38", res);
            formatAppLog("log", "at pages/index/index.vue:39", "条码类型：" + res.scanType);
            formatAppLog("log", "at pages/index/index.vue:40", "条码内容：" + res.result);
          }
        });
      }
    }
  };
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_scan = vue.resolveComponent("scan");
    return vue.openBlock(), vue.createElementBlock("view", { class: "content" }, [
      vue.createVNode(_component_scan),
      vue.createElementVNode("image", {
        class: "logo",
        src: "/static/logo.png"
      }),
      vue.createElementVNode("view", { class: "text-area" }, [
        vue.createElementVNode(
          "text",
          { class: "title" },
          vue.toDisplayString($data.title),
          1
          /* TEXT */
        )
      ]),
      vue.createElementVNode("button", {
        onClick: _cache[0] || (_cache[0] = (...args) => $options.phone && $options.phone(...args))
      }, "点击")
    ]);
  }
  const PagesIndexIndex = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__file", "F:/TestPDA/pages/index/index.vue"]]);
  __definePage("pages/index/index", PagesIndexIndex);
  const _sfc_main = {
    onLaunch: function() {
      formatAppLog("log", "at App.vue:4", "App Launch");
    },
    onShow: function() {
      formatAppLog("log", "at App.vue:7", "App Show");
    },
    onHide: function() {
      formatAppLog("log", "at App.vue:10", "App Hide");
    }
  };
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "F:/TestPDA/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    return {
      app
    };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);
