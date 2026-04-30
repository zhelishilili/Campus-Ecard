"use strict";
const common_vendor = require("./common/vendor.js");
const _sfc_main = {
  data() {
    const today = /* @__PURE__ */ new Date();
    const currentYear = 2025;
    const currentMonth = today.getMonth() + 1;
    const currentDate = today.getDate();
    const formatDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };
    const selectedDate = formatDate(new Date(currentYear, currentMonth - 1, currentDate));
    return {
      currentYear,
      currentMonth,
      selectedDate,
      currentWeek: 1,
      selectedDayIndex: 0,
      weekDays: [
        { name: "周一", date: "" },
        { name: "周二", date: "" },
        { name: "周三", date: "" },
        { name: "周四", date: "" },
        { name: "周五", date: "" }
      ],
      timeSlots: [
        "第1节\n08:00-08:40",
        "第2节\n08:50-09:30",
        "第3节\n09:50-10:30",
        "第4节\n10:40-11:20",
        "第5节\n14:00-14:40",
        "第6节\n14:50-15:30",
        "第7节\n15:50-16:30",
        "第8节\n16:40-17:20",
        "第9节\n19:00-20:30"
      ],
      courseData: {
        "周一": {
          "第1节\n08:00-08:40": [{
            name: "高等数学",
            location: "教A-101"
          }],
          "第2节\n08:50-09:30": [{
            name: "大学英语",
            location: "教B-203"
          }],
          "第4节\n09:50-11:20": [{
            name: "程序设计",
            location: "实验楼305"
          }]
        },
        "周二": {
          "第1节\n08:00-08:40": [{
            name: "数据结构",
            location: "教C-402"
          }],
          "第5节\n14:00-14:40": [{
            name: "体育",
            location: "体育馆"
          }]
        },
        "周三": {
          "第2节\n08:50-09:30": [{
            name: "大学物理",
            location: "教A-201"
          }],
          "第4节\n10:40-11:20": [{
            name: "线性代数",
            location: "教B-102"
          }]
        },
        "周四": {
          "第1节\n08:00-08:40": [{
            name: "计算机网络",
            location: "实验楼301"
          }],
          "第7节\n15:50-16:30": [{
            name: "选修课",
            location: "教D-105"
          }]
        },
        "周五": {
          "第2节\n08:50-09:30": [{
            name: "软件工程",
            location: "教C-303"
          }],
          "第4节\n09:50-10:30": [{
            name: "数据库原理",
            location: "实验楼303"
          }]
        }
      },
      courseColors: {
        "高等数学": "#ff6f61",
        "大学英语": "#ffcc5c",
        "程序设计": "#4ecdc4",
        "数据结构": "#a1ff33",
        "体育": "#ffad5a",
        "大学物理": "#ff6f61",
        "线性代数": "#ffcc5c",
        "计算机网络": "#4ecdc4",
        "选修课": "#a1ff33",
        "软件工程": "#ffad5a",
        "数据库原理": "#ff6f61"
      }
    };
  },
  computed: {
    // 显示选中的日期
    selectedDateDisplay() {
      const date = new Date(this.selectedDate);
      return `${date.getMonth() + 1}月${date.getDate()}日`;
    }
  },
  mounted() {
    this.updateWeekDays();
  },
  methods: {
    // 日期选择
    onDateChange(e) {
      this.selectedDate = e.detail.value;
      this.updateWeekDays();
    },
    // 选择日期
    selectDay(index) {
      this.selectedDayIndex = index;
    },
    // 更新周日期显示
    updateWeekDays() {
      const selectedDate = new Date(this.selectedDate);
      const dayOfWeek = selectedDate.getDay();
      const monday = new Date(selectedDate);
      const dayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
      monday.setDate(selectedDate.getDate() + dayOffset);
      this.updateWeekNumber(monday);
      for (let i = 0; i < 5; i++) {
        const date = new Date(monday);
        date.setDate(monday.getDate() + i);
        this.weekDays[i].date = `${date.getMonth() + 1}月${date.getDate()}日`;
      }
      this.selectedDayIndex = dayOfWeek === 0 ? 4 : dayOfWeek - 1;
    },
    // 更新周数
    updateWeekNumber(monday) {
      const schoolYearStart = new Date(this.currentYear, 8, 1);
      const startDayOfWeek = schoolYearStart.getDay();
      const firstMonday = new Date(schoolYearStart);
      const firstMondayOffset = startDayOfWeek === 0 ? 1 : startDayOfWeek > 1 ? 1 - startDayOfWeek : 0;
      firstMonday.setDate(schoolYearStart.getDate() + firstMondayOffset);
      const diffTime = monday - firstMonday;
      const diffWeeks = Math.ceil(diffTime / (1e3 * 60 * 60 * 24 * 7));
      this.currentWeek = diffWeeks + 1;
    },
    // 获取某天某节的课程
    getCourses(day, timeSlot) {
      var _a;
      return ((_a = this.courseData[day]) == null ? void 0 : _a[timeSlot]) || [];
    },
    // 获取课程颜色
    getCourseColor(day, timeSlot) {
      const course = this.getCourses(day, timeSlot)[0];
      return course ? this.courseColors[course.name] || "#5470c6" : "#f5f5f5";
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($options.selectedDateDisplay),
    b: $data.selectedDate,
    c: common_vendor.o((...args) => $options.onDateChange && $options.onDateChange(...args)),
    d: common_vendor.f($data.weekDays, (day, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(day.name),
        b: $data.selectedDayIndex === index
      }, $data.selectedDayIndex === index ? {} : {}, {
        c: index,
        d: $data.selectedDayIndex === index ? 1 : "",
        e: common_vendor.o(($event) => $options.selectDay(index), index)
      });
    }),
    e: common_vendor.f($data.timeSlots, (slot, index, i0) => {
      return {
        a: common_vendor.t(slot),
        b: index
      };
    }),
    f: common_vendor.f($data.weekDays, (day, dayIndex, i0) => {
      return {
        a: common_vendor.f($data.timeSlots, (slot, slotIndex, i1) => {
          return common_vendor.e({
            a: $options.getCourses(day.name, slot).length > 0
          }, $options.getCourses(day.name, slot).length > 0 ? {
            b: common_vendor.t($options.getCourses(day.name, slot)[0].name),
            c: common_vendor.t($options.getCourses(day.name, slot)[0].location),
            d: $options.getCourseColor(day.name, slot)
          } : {}, {
            e: slotIndex
          });
        }),
        b: dayIndex
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
exports.MiniProgramPage = MiniProgramPage;
//# sourceMappingURL=../.sourcemap/mp-weixin/timetable.js.map
