/* 拾级 · 数学自修 — 应用逻辑（无框架、无构建步骤、可离线运行） */
(function () {
  'use strict';

  var DATA = window.MATH_DATA;
  var MR = window.MathRender;
  var viewEl = document.getElementById('mainContent');

  if (!DATA || !MR) {
    if (viewEl) {
      viewEl.innerHTML = '<div class="boot-error"><h1>页面没有完整加载</h1><p>课程数据或排版组件缺失。请确认通过完整的 <code>math-academy/index.html</code> 打开页面，并检查浏览器控制台。</p></div>';
    }
    return;
  }

  var escapeHtml = MR.escapeHtml;
  var PROGRESS_KEY = 'shiji.math.progress.v1';
  var REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ICONS = {
    home: '<path d="M3.5 10.8 12 4l8.5 6.8v8.7a1 1 0 0 1-1 1h-5v-6h-5v6h-5a1 1 0 0 1-1-1v-8.7Z"/>',
    map: '<path d="m3.5 6.2 5.5-2 6 2 5.5-2v13.6l-5.5 2-6-2-5.5 2V6.2Z"/><path d="M9 4.2v13.6M15 6.2v13.6"/>',
    guide: '<path d="M12 6.5c-1.8-1.6-4.2-2.1-7.2-1.8v12.2c3-.3 5.4.3 7.2 1.8 1.8-1.5 4.2-2.1 7.2-1.8V4.7c-3-.3-5.4.2-7.2 1.8Z"/><path d="M12 6.5v12.2"/>',
    search: '<circle cx="11" cy="11" r="6.7"/><path d="m16 16 4.2 4.2"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    arrowRight: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    arrowLeft: '<path d="M20 12H5M11 6l-6 6 6 6"/>',
    clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.2V12l3.2 2"/>',
    book: '<path d="M4.5 5.2c2.7-.6 5.2-.2 7.5 1.3 2.3-1.5 4.8-1.9 7.5-1.3v13c-2.7-.6-5.2-.2-7.5 1.3-2.3-1.5-4.8-1.9-7.5-1.3v-13Z"/><path d="M12 6.5v13"/>',
    check: '<path d="m4.5 12.6 4.8 4.8L19.5 7.2"/>',
    checkCircle: '<circle cx="12" cy="12" r="8.5"/><path d="m8.2 12.2 2.6 2.6 5-5.2"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6.5 6.5 0 0 0-3.9 11.7c.6.5 1 1.2 1 2h5.8c0-.8.4-1.5 1-2A6.5 6.5 0 0 0 12 3Z"/>',
    pencil: '<path d="m4 20 4.2-1 10.6-10.6a2 2 0 0 0 0-2.8l-.4-.4a2 2 0 0 0-2.8 0L5 15.8 4 20Z"/><path d="m13.8 6.2 4 4"/>',
    reset: '<path d="M4.5 11.5A7.5 7.5 0 1 1 7 17.3"/><path d="M4.5 5v6.5H11"/>',
    note: '<path d="M5 4.5h14v15H5z"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.2M12 7.8h.01"/>',
    layers: '<path d="m12 3.5 9 4.8-9 4.8-9-4.8 9-4.8Z"/><path d="m3 12 9 4.8 9-4.8"/><path d="m3 16 9 4.8 9-4.8"/>',
    spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/>',
  };

  var BRAND_MARK = '<svg viewBox="0 0 40 40" width="38" height="38" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="11" fill="rgba(244,239,228,.07)" stroke="rgba(244,239,228,.22)"/><path d="M9 28.5h7v-6.5h6.5v-6.5H31" fill="none" stroke="#f3eedf" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="31" cy="15.5" r="2.5" fill="#e0a85a"/></svg>';

  function icon(name, size, className) {
    var body = ICONS[name];
    if (!body) return '';
    var s = size || 18;
    return '<svg class="icon ' + (className || '') + '" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  // ---------------------------------------------------------------------------
  // 数据索引
  // ---------------------------------------------------------------------------
  var stageById = new Map(DATA.stages.map(function (stage) { return [stage.id, stage]; }));
  var courseById = new Map(DATA.courses.map(function (course) { return [course.id, course]; }));
  var lessonById = new Map(DATA.lessons.map(function (lesson) { return [lesson.id, lesson]; }));
  var orderedLessons = [];
  DATA.courses.forEach(function (course) {
    course.lessonIds.forEach(function (lessonId) {
      var lesson = lessonById.get(lessonId);
      if (lesson) orderedLessons.push(lesson);
    });
  });
  var lessonPosition = new Map(orderedLessons.map(function (lesson, index) { return [lesson.id, index]; }));
  var allChecks = [];
  DATA.lessons.forEach(function (lesson) {
    (lesson.checks || []).forEach(function (check) { allChecks.push({ check: check, lesson: lesson }); });
  });
  var checkById = new Map(allChecks.map(function (item) { return [item.check.id, item]; }));
  var TOTAL_LESSONS = orderedLessons.length;
  var TOTAL_COURSES = DATA.courses.length;
  var TOTAL_CHECKS = allChecks.length;
  var TOTAL_HOURS = DATA.courses.reduce(function (sum, course) { return sum + (course.estimatedHours || 0); }, 0);
  var TOP_RING_CIRCUMFERENCE = 2 * Math.PI * 15;
  var HERO_RING_CIRCUMFERENCE = 2 * Math.PI * 48;
  var LEVEL_CLASSES = { '基础': 'level-basic', '进阶': 'level-intermediate', '挑战': 'level-challenge' };

  // ---------------------------------------------------------------------------
  // 本地学习进度
  // ---------------------------------------------------------------------------
  function emptyStore() {
    return { completed: new Set(), solvedChecks: {}, notes: {}, lastLessonId: null };
  }

  function loadStore() {
    var store = emptyStore();
    try {
      var raw = window.localStorage.getItem(PROGRESS_KEY);
      if (!raw) return store;
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed.completed)) {
        parsed.completed.forEach(function (id) { if (lessonById.has(id)) store.completed.add(id); });
      }
      if (parsed.solvedChecks && typeof parsed.solvedChecks === 'object' && !Array.isArray(parsed.solvedChecks)) {
        Object.keys(parsed.solvedChecks).forEach(function (id) { if (checkById.has(id)) store.solvedChecks[id] = parsed.solvedChecks[id]; });
      }
      if (parsed.notes && typeof parsed.notes === 'object' && !Array.isArray(parsed.notes)) {
        Object.keys(parsed.notes).forEach(function (id) { if (lessonById.has(id) && typeof parsed.notes[id] === 'string') store.notes[id] = parsed.notes[id]; });
      }
      if (lessonById.has(parsed.lastLessonId)) store.lastLessonId = parsed.lastLessonId;
    } catch (error) {
      // 本地存储不可用或数据损坏时，从干净状态开始；游戏/学习功能不受影响。
    }
    return store;
  }

  function saveStore() {
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify({
        completed: Array.from(store.completed),
        solvedChecks: store.solvedChecks,
        notes: store.notes,
        lastLessonId: store.lastLessonId,
        updatedAt: Date.now(),
      }));
    } catch (error) {
      // 隐私模式或存储空间不足时静默降级。
    }
  }

  var store = loadStore();
  var currentRoute = null;
  var currentCleanup = null;
  var sidebarOpen = false;
  var lastSidebarFocus = null;
  var toastTimer = null;
  var searchIndex = null;
  var searchItems = [];
  var searchActiveIndex = 0;
  var searchLastQuery = '';
  var lastRenderedView = null;

  var sidebarEl = document.getElementById('sidebar');
  var mainEl = document.getElementById('main');
  var sidebarInner = document.getElementById('sidebarInner');
  var sidebarOverlay = document.getElementById('sidebarOverlay');
  var menuBtn = document.getElementById('menuBtn');
  var searchDialog = document.getElementById('searchDialog');
  var searchInput = document.getElementById('searchInput');
  var searchResultsEl = document.getElementById('searchResults');
  var searchBtn = document.getElementById('searchBtn');
  var searchClose = document.getElementById('searchClose');
  var footerSearchBtn = document.getElementById('footerSearchBtn');
  var breadcrumbsEl = document.getElementById('breadcrumbs');
  var topProgressEl = document.getElementById('topProgress');
  var topProgressRing = document.getElementById('topProgressRing');
  var topProgressText = document.getElementById('topProgressText');
  var toastEl = document.getElementById('toast');

  // ---------------------------------------------------------------------------
  // 进度计算
  // ---------------------------------------------------------------------------
  function getTotalStats() {
    var doneLessons = 0;
    orderedLessons.forEach(function (lesson) { if (store.completed.has(lesson.id)) doneLessons += 1; });
    var doneCourses = 0;
    DATA.courses.forEach(function (course) {
      if (course.lessonIds.every(function (id) { return store.completed.has(id); })) doneCourses += 1;
    });
    var solvedChecks = 0;
    Object.keys(store.solvedChecks).forEach(function (id) { if (checkById.has(id)) solvedChecks += 1; });
    return {
      doneLessons: doneLessons,
      doneCourses: doneCourses,
      solvedChecks: solvedChecks,
      percent: TOTAL_LESSONS ? Math.round((doneLessons / TOTAL_LESSONS) * 100) : 0,
    };
  }

  function getStageStats(stage) {
    var courses = DATA.courses.filter(function (course) { return course.stageId === stage.id; });
    var lessonIds = [];
    courses.forEach(function (course) { lessonIds = lessonIds.concat(course.lessonIds); });
    var done = lessonIds.filter(function (id) { return store.completed.has(id); }).length;
    return {
      courses: courses,
      courseCount: courses.length,
      lessonCount: lessonIds.length,
      doneCount: done,
      percent: lessonIds.length ? Math.round((done / lessonIds.length) * 100) : 0,
    };
  }

  function getCourseStats(course) {
    var done = course.lessonIds.filter(function (id) { return store.completed.has(id); }).length;
    var nextLesson = null;
    for (var i = 0; i < course.lessonIds.length; i += 1) {
      if (!store.completed.has(course.lessonIds[i])) { nextLesson = lessonById.get(course.lessonIds[i]); break; }
    }
    return {
      total: course.lessonIds.length,
      done: done,
      percent: course.lessonIds.length ? Math.round((done / course.lessonIds.length) * 100) : 0,
      nextLesson: nextLesson || lessonById.get(course.lessonIds[0]) || null,
      allDone: course.lessonIds.length > 0 && done === course.lessonIds.length,
    };
  }

  function getNextLesson() {
    if (store.lastLessonId && lessonById.has(store.lastLessonId) && !store.completed.has(store.lastLessonId)) {
      return lessonById.get(store.lastLessonId);
    }
    for (var i = 0; i < orderedLessons.length; i += 1) {
      if (!store.completed.has(orderedLessons[i].id)) return orderedLessons[i];
    }
    return null;
  }

  function getAdjacentLessons(lesson) {
    var position = lessonPosition.get(lesson.id);
    return {
      prev: position > 0 ? orderedLessons[position - 1] : null,
      next: position < orderedLessons.length - 1 ? orderedLessons[position + 1] : null,
    };
  }

  // ---------------------------------------------------------------------------
  // 通用小组件
  // ---------------------------------------------------------------------------
  function stageStyle(stage) {
    return '--stage-color:' + stage.color + ';';
  }

  function stageByCourse(course) {
    return stageById.get(course.stageId);
  }

  function overline(text, light) {
    return '<p class="overline' + (light ? ' overline-light' : '') + '">' + escapeHtml(text) + '</p>';
  }

  function prereqChips(course) {
    if (!course.prerequisites || course.prerequisites.length === 0) {
      return '<span class="prereq-empty">无先修要求，可以从这里开始。</span>';
    }
    return '<div class="prereq-list">' + course.prerequisites.map(function (id) {
      var prereq = courseById.get(id);
      if (!prereq) return '';
      return '<a class="prereq-chip" href="#/course/' + prereq.id + '">' + icon('arrowRight', 12) + '<span>' + escapeHtml(prereq.title) + '</span></a>';
    }).join('') + '</div>';
  }

  function stageCard(stage) {
    var stats = getStageStats(stage);
    return (
      '<article class="stage-card" style="' + stageStyle(stage) + '">' +
        '<span class="stage-watermark" aria-hidden="true">' + escapeHtml(stage.symbol) + '</span>' +
        '<div class="stage-card-top">' +
          '<span class="stage-index">STAGE ' + String(stage.index).padStart(2, '0') + '</span>' +
          '<span class="stage-kicker">' + escapeHtml(stage.kicker) + '</span>' +
        '</div>' +
        '<h3 class="stage-card-title"><a href="#/path?stage=' + stage.id + '">' + escapeHtml(stage.title) + '</a></h3>' +
        '<p class="stage-card-sub">' + escapeHtml(stage.subtitle) + '</p>' +
        '<p class="stage-card-desc">' + escapeHtml(stage.description) + '</p>' +
        '<div class="stage-card-foot">' +
          '<div class="stage-counts"><span>' + stats.courseCount + ' 门课程</span><span>' + stats.lessonCount + ' 篇讲义</span></div>' +
          '<div class="progress-line" aria-hidden="true"><span style="width:' + stats.percent + '%"></span></div>' +
          '<div class="stage-card-bottom">' +
            '<a class="text-link" href="#/path?stage=' + stage.id + '">查看阶段 ' + icon('arrowRight', 14) + '</a>' +
            '<span class="stage-percent">' + stats.doneCount + ' / ' + stats.lessonCount + '</span>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function courseCard(course) {
    var stage = stageByCourse(course);
    var stats = getCourseStats(course);
    return (
      '<a class="course-card" href="#/course/' + course.id + '" style="' + stageStyle(stage) + '">' +
        '<div class="course-card-top">' +
          '<span class="course-code">' + escapeHtml(course.code) + '</span>' +
          '<span class="course-level">' + escapeHtml(course.level) + '</span>' +
          '<span class="course-card-arrow" aria-hidden="true">' + icon('arrowRight', 16) + '</span>' +
        '</div>' +
        '<h3 class="course-card-title">' + escapeHtml(course.title) + '</h3>' +
        '<p class="course-card-sub">' + escapeHtml(course.subtitle) + '</p>' +
        '<p class="course-card-desc">' + escapeHtml(course.description) + '</p>' +
        '<div class="tag-row">' + course.tags.map(function (tag) { return '<span class="tag">' + escapeHtml(tag) + '</span>'; }).join('') + '</div>' +
        '<div class="course-card-foot">' +
          '<div class="course-card-meta"><span>' + course.lessonIds.length + ' 篇讲义</span><span>约 ' + course.estimatedHours + ' 小时</span></div>' +
          '<div class="course-card-progress"><div class="progress-line" aria-hidden="true"><span style="width:' + stats.percent + '%"></span></div><span>' + stats.done + ' / ' + stats.total + '</span></div>' +
        '</div>' +
      '</a>'
    );
  }

  // ---------------------------------------------------------------------------
  // 侧边栏
  // ---------------------------------------------------------------------------
  function renderSidebar() {
    var total = getTotalStats();
    var stageHtml = DATA.stages.map(function (stage) {
      var courses = DATA.courses.filter(function (course) { return course.stageId === stage.id; });
      return (
        '<section class="side-stage" data-stage-id="' + stage.id + '">' +
          '<a class="side-stage-head" href="#/path?stage=' + stage.id + '">' +
            '<span class="side-stage-num" style="--stage-color:' + stage.color + '">' + escapeHtml(stage.numeral) + '</span>' +
            '<span class="side-stage-name">' + escapeHtml(stage.title) + '</span>' +
            '<span class="side-stage-tag">' + escapeHtml(stage.subtitle) + '</span>' +
          '</a>' +
          '<ul class="side-course-list">' + courses.map(function (course) {
            return (
              '<li><a class="side-course" href="#/course/' + course.id + '" data-course-id="' + course.id + '">' +
                '<span class="side-course-code">' + escapeHtml(course.code) + '</span>' +
                '<span class="side-course-name">' + escapeHtml(course.title) + '</span>' +
                '<span class="side-course-mark" aria-hidden="true"><span class="side-course-dot"></span><span class="side-course-check">' + icon('check', 12) + '</span></span>' +
              '</a></li>'
            );
          }).join('') + '</ul>' +
        '</section>'
      );
    }).join('');

    sidebarInner.innerHTML =
      '<div class="sidebar-head">' +
        '<a class="brand" href="#/" aria-label="拾级 · 数学自修，回到学习总览">' +
          '<span class="brand-mark">' + BRAND_MARK + '</span>' +
          '<span class="brand-text"><span class="brand-name">拾级</span><span class="brand-sub">STEPWISE MATHEMATICS</span></span>' +
        '</a>' +
        '<button class="icon-button sidebar-close" id="sidebarClose" type="button" aria-label="关闭课程导航">' + icon('close', 18) + '</button>' +
      '</div>' +
      '<nav class="primary-nav" aria-label="主导航">' +
        '<a class="primary-link" href="#/" data-nav="home">' + icon('home', 18) + '<span>学习总览</span></a>' +
        '<a class="primary-link" href="#/path" data-nav="path">' + icon('map', 18) + '<span>课程地图</span></a>' +
        '<a class="primary-link" href="#/guide" data-nav="guide">' + icon('guide', 18) + '<span>学习指南</span></a>' +
      '</nav>' +
      '<div class="sidebar-rule"></div>' +
      '<div class="sidebar-scroll">' +
        '<div class="sidebar-label"><span>学习路径</span><span>' + TOTAL_COURSES + ' 门课程</span></div>' +
        stageHtml +
      '</div>' +
      '<div class="sidebar-progress">' +
        '<div class="sidebar-progress-top"><span>学习进度</span><strong id="sidebarProgressPct">' + total.percent + '%</strong></div>' +
        '<div class="progress-line"><span id="sidebarProgressFill" style="width:' + total.percent + '%"></span></div>' +
        '<div class="sidebar-progress-meta"><span id="sidebarProgressText">已完成 ' + total.doneLessons + ' / ' + TOTAL_LESSONS + ' 讲</span><span id="sidebarProgressCourses">' + total.doneCourses + ' / ' + TOTAL_COURSES + ' 门课程</span></div>' +
      '</div>';
  }

  function updateProgressUI() {
    var total = getTotalStats();
    if (topProgressText) topProgressText.textContent = total.doneLessons + ' / ' + TOTAL_LESSONS;
    if (topProgressRing) {
      topProgressRing.style.strokeDasharray = String(TOP_RING_CIRCUMFERENCE);
      topProgressRing.style.strokeDashoffset = String(TOP_RING_CIRCUMFERENCE * (1 - total.percent / 100));
    }
    if (topProgressEl) topProgressEl.setAttribute('aria-label', '学习进度：已完成 ' + total.doneLessons + ' / ' + TOTAL_LESSONS + ' 篇讲义');

    var pctEl = document.getElementById('sidebarProgressPct');
    var fillEl = document.getElementById('sidebarProgressFill');
    var textEl = document.getElementById('sidebarProgressText');
    var coursesEl = document.getElementById('sidebarProgressCourses');
    if (pctEl) pctEl.textContent = total.percent + '%';
    if (fillEl) fillEl.style.width = total.percent + '%';
    if (textEl) textEl.textContent = '已完成 ' + total.doneLessons + ' / ' + TOTAL_LESSONS + ' 讲';
    if (coursesEl) coursesEl.textContent = total.doneCourses + ' / ' + TOTAL_COURSES + ' 门课程';

    document.querySelectorAll('.side-course').forEach(function (link) {
      var course = courseById.get(link.dataset.courseId);
      if (!course) return;
      var stats = getCourseStats(course);
      link.classList.toggle('is-done', stats.allDone);
      link.classList.toggle('is-started', stats.done > 0 && !stats.allDone);
    });
  }

  function updateSidebarActive(route) {
    var navKey = null;
    if (route.view === 'home') navKey = 'home';
    else if (route.view === 'path') navKey = 'path';
    else if (route.view === 'guide') navKey = 'guide';
    document.querySelectorAll('.primary-link').forEach(function (link) {
      link.classList.toggle('is-active', link.dataset.nav === navKey);
    });

    var activeCourseId = null;
    if (route.view === 'course') activeCourseId = route.segments[1];
    else if (route.view === 'lesson') {
      var lesson = lessonById.get(route.segments[1]);
      if (lesson) activeCourseId = lesson.courseId;
    }
    var activeStageId = null;
    if (activeCourseId && courseById.has(activeCourseId)) activeStageId = courseById.get(activeCourseId).stageId;

    document.querySelectorAll('.side-course').forEach(function (link) {
      link.classList.toggle('is-active', link.dataset.courseId === activeCourseId);
    });
    document.querySelectorAll('.side-stage').forEach(function (stageEl) {
      stageEl.classList.toggle('is-current', stageEl.dataset.stageId === activeStageId);
    });

    if (activeCourseId) {
      var activeLink = sidebarInner.querySelector('.side-course.is-active');
      var scroller = sidebarInner.querySelector('.sidebar-scroll');
      if (activeLink && scroller) {
        var top = activeLink.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
        scroller.scrollTop = Math.max(0, top - 96);
      }
    }
  }

  function openSidebar() {
    if (!sidebarEl) return;
    sidebarOpen = true;
    lastSidebarFocus = document.activeElement;
    sidebarEl.classList.add('is-open');
    if (sidebarOverlay) sidebarOverlay.hidden = false;
    if (mainEl) mainEl.inert = true;
    document.body.classList.add('sidebar-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    var closeBtn = document.getElementById('sidebarClose');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeSidebar(restoreFocus) {
    if (!sidebarEl || !sidebarOpen) return;
    sidebarOpen = false;
    sidebarEl.classList.remove('is-open');
    if (sidebarOverlay) sidebarOverlay.hidden = true;
    if (mainEl) mainEl.inert = false;
    document.body.classList.remove('sidebar-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    if (restoreFocus !== false) {
      if (lastSidebarFocus && typeof lastSidebarFocus.focus === 'function') lastSidebarFocus.focus({ preventScroll: true });
      else if (menuBtn) menuBtn.focus({ preventScroll: true });
    }
  }

  // ---------------------------------------------------------------------------
  // 路由与公共渲染
  // ---------------------------------------------------------------------------
  function parseRoute() {
    var raw = window.location.hash.replace(/^#/, '') || '/';
    var parts = raw.split('?');
    var pathPart = parts[0] || '/';
    var query = new URLSearchParams(parts[1] || '');
    var segments = pathPart.split('/').filter(Boolean).map(function (segment) {
      try { return decodeURIComponent(segment); } catch (error) { return segment; }
    });
    if (segments.length === 0) return { view: 'home', segments: segments, query: query };
    if (segments.length === 1 && segments[0] === 'path') return { view: 'path', segments: segments, query: query };
    if (segments.length === 1 && segments[0] === 'guide') return { view: 'guide', segments: segments, query: query };
    if (segments.length === 2 && segments[0] === 'course') return { view: 'course', segments: segments, query: query };
    if (segments.length === 2 && segments[0] === 'lesson') return { view: 'lesson', segments: segments, query: query };
    return { view: 'not-found', segments: segments, query: query };
  }

  function navigate(hash) {
    var target = hash.charAt(0) === '#' ? hash : '#' + hash;
    if (window.location.hash === target) {
      renderRoute();
    } else {
      window.location.hash = target;
    }
  }

  function setViewCleanup(fn) {
    currentCleanup = typeof fn === 'function' ? fn : null;
  }

  function cleanupView() {
    if (typeof currentCleanup === 'function') {
      try { currentCleanup(); } catch (error) { /* 忽略清理错误 */ }
    }
    currentCleanup = null;
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    toastEl.classList.add('is-visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
      toastEl.hidden = true;
      toastTimer = null;
    }, 2600);
  }

  function renderBreadcrumbs(route) {
    if (!breadcrumbsEl) return;
    var crumbs = [];
    if (route.view === 'home') {
      crumbs = [{ label: '学习总览' }];
    } else if (route.view === 'path') {
      crumbs = [{ label: '学习总览', href: '#/' }, { label: '课程地图' }];
      var stage = stageById.get(route.query.get('stage'));
      if (stage) crumbs.push({ label: stage.title });
    } else if (route.view === 'guide') {
      crumbs = [{ label: '学习总览', href: '#/' }, { label: '学习指南' }];
    } else if (route.view === 'course') {
      var course = courseById.get(route.segments[1]);
      if (course) {
        var stageForCourse = stageByCourse(course);
        crumbs = [{ label: '课程地图', href: '#/path' }, { label: stageForCourse.title, href: '#/path?stage=' + stageForCourse.id }, { label: course.title }];
      } else crumbs = [{ label: '课程地图', href: '#/path' }, { label: '未找到课程' }];
    } else if (route.view === 'lesson') {
      var lesson = lessonById.get(route.segments[1]);
      if (lesson) {
        var courseForLesson = courseById.get(lesson.courseId);
        crumbs = [{ label: courseForLesson.title, href: '#/course/' + courseForLesson.id }, { label: '第 ' + lesson.order + ' 讲' }];
      } else crumbs = [{ label: '课程地图', href: '#/path' }, { label: '未找到讲义' }];
    } else {
      crumbs = [{ label: '学习总览', href: '#/' }, { label: '未找到页面' }];
    }
    breadcrumbsEl.innerHTML = crumbs.map(function (crumb, index) {
      var isLast = index === crumbs.length - 1;
      var part = crumb.href && !isLast
        ? '<a href="' + crumb.href + '">' + escapeHtml(crumb.label) + '</a>'
        : '<span' + (isLast ? ' class="crumb-current" aria-current="page"' : '') + '>' + escapeHtml(crumb.label) + '</span>';
      return (index > 0 ? '<span class="crumb-sep" aria-hidden="true">' + icon('chevronRight', 13) + '</span>' : '') + part;
    }).join('');
  }

  // ---------------------------------------------------------------------------
  // 首页
  // ---------------------------------------------------------------------------
  function renderHome() {
    var total = getTotalStats();
    var next = getNextLesson();
    var nextCourse = next ? courseById.get(next.courseId) : null;
    var nextStage = nextCourse ? stageByCourse(nextCourse) : null;
    var offset = HERO_RING_CIRCUMFERENCE * (1 - total.percent / 100);
    var ctaHref = next ? '#/lesson/' + next.id : '#/path';
    var ctaLabel = total.doneLessons === 0 ? '从第一课开始' : (next ? '继续学习' : '回顾课程地图');
    var nextHtml;
    if (next) {
      nextHtml =
        '<a class="next-lesson" href="' + ctaHref + '">' +
          '<span class="next-lesson-top"><span class="stage-dot" style="--stage-color:' + nextStage.color + '"></span><span>' + escapeHtml(nextStage.title) + ' · ' + escapeHtml(nextCourse.title) + '</span><span class="next-lesson-order">第 ' + next.order + ' 讲</span></span>' +
          '<strong class="next-lesson-title">' + escapeHtml(next.title) + '</strong>' +
          '<span class="next-lesson-meta"><span>' + icon('clock', 14) + ' 约 ' + next.estimatedMinutes + ' 分钟</span><span>' + icon('arrowRight', 14) + ' ' + (total.doneLessons === 0 ? '开始学习' : '继续') + '</span></span>' +
        '</a>';
    } else {
      nextHtml =
        '<div class="next-lesson is-empty">' +
          '<span class="next-lesson-top"><span>' + icon('spark', 15) + ' 全部主线讲义已完成</span></span>' +
          '<strong class="next-lesson-title">可以开始选择方向深耕了</strong>' +
          '<span class="next-lesson-meta"><span>回看课程地图，或重读任何一讲</span></span>' +
        '</div>';
    }
    return (
      '<div class="home">' +
        '<section class="hero" aria-labelledby="heroTitle">' +
          '<span class="hero-watermark" aria-hidden="true">∑</span>' +
          '<div class="hero-copy">' +
            '<p class="eyebrow"><span class="eyebrow-dot"></span>A SELF-STUDY CURRICULUM · 数学专业本科自学路线</p>' +
            '<h1 id="heroTitle">从数数，<br><em>到证明。</em></h1>' +
            '<p class="hero-lede">一条为自学者铺设的数学路线。从四则运算出发，经过微积分、严格分析、抽象代数与专业核心，一直走到现代数学的门口。<strong>每一步，都有来路。</strong></p>' +
            '<div class="hero-actions">' +
              '<a class="btn btn-primary btn-lg" href="' + ctaHref + '">' + ctaLabel + icon('arrowRight', 18) + '</a>' +
              '<a class="btn btn-outline btn-lg" href="#/path">浏览课程地图</a>' +
            '</div>' +
            '<dl class="hero-stats">' +
              '<div><dt>阶段</dt><dd>' + DATA.stages.length + '</dd></div>' +
              '<div><dt>课程</dt><dd>' + TOTAL_COURSES + '</dd></div>' +
              '<div><dt>核心讲义</dt><dd>' + TOTAL_LESSONS + '</dd></div>' +
              '<div><dt>建议学时</dt><dd>' + TOTAL_HOURS.toLocaleString('zh-CN') + '<small>h</small></dd></div>' +
            '</dl>' +
          '</div>' +
          '<aside class="hero-panel" aria-label="学习进度">' +
            '<div class="progress-card">' +
              '<div class="progress-card-head"><span class="overline">YOUR PROGRESS</span><span class="progress-period">' + (total.doneLessons === 0 ? '新的起点' : '持续积累中') + '</span></div>' +
              '<div class="progress-main">' +
                '<div class="ring-large" role="img" aria-label="学习进度 ' + total.percent + '%">' +
                  '<svg viewBox="0 0 120 120" width="126" height="126" aria-hidden="true">' +
                    '<circle class="ring-track" cx="60" cy="60" r="48"></circle>' +
                    '<circle class="ring-fill" cx="60" cy="60" r="48" stroke-dasharray="' + HERO_RING_CIRCUMFERENCE + '" stroke-dashoffset="' + offset + '"></circle>' +
                  '</svg>' +
                  '<div class="ring-label"><strong>' + total.percent + '<span>%</span></strong><small>已完成</small></div>' +
                '</div>' +
                '<div class="progress-facts">' +
                  '<div><span>已完成讲义</span><strong>' + total.doneLessons + '<small> / ' + TOTAL_LESSONS + '</small></strong></div>' +
                  '<div><span>完成课程</span><strong>' + total.doneCourses + '<small> / ' + TOTAL_COURSES + '</small></strong></div>' +
                  '<div><span>已掌握检查</span><strong>' + total.solvedChecks + '<small> / ' + TOTAL_CHECKS + '</small></strong></div>' +
                '</div>' +
              '</div>' +
              '<div class="next-card">' +
                '<span class="overline">' + (total.doneLessons === 0 ? 'START HERE' : 'UP NEXT') + '</span>' +
                nextHtml +
              '</div>' +
            '</div>' +
          '</aside>' +
        '</section>' +

        '<section class="section stage-section" aria-labelledby="routeTitle">' +
          '<div class="section-head">' +
            '<div><p class="section-kicker">THE ROUTE</p><h2 id="routeTitle">五个阶段，一条上升的路</h2></div>' +
            '<p class="section-side">从算术到现代数学，每一阶段都为下一阶段准备语言、直觉与严格性。完成建议学时约 ' + TOTAL_HOURS.toLocaleString('zh-CN') + ' 小时。</p>' +
          '</div>' +
          '<div class="stage-grid">' + DATA.stages.map(stageCard).join('') + '</div>' +
        '</section>' +

        '<section class="study-band" aria-labelledby="howTitle">' +
          '<div class="study-band-copy">' +
            '<p class="overline overline-light">HOW TO STUDY</p>' +
            '<h2 id="howTitle">数学不是看会的，<br>是做会的。</h2>' +
            '<p>每一讲都配有核心讲解、理解检查和动手练习。先自己尝试，再展开解答；把证明当成写作来练，把错题当成地图。</p>' +
            '<a class="btn btn-light" href="#/guide">阅读学习指南' + icon('arrowRight', 17) + '</a>' +
          '</div>' +
          '<ol class="principle-list">' +
            '<li><span class="principle-num">01</span><div><h3>先问为什么</h3><p>每条定义与定理，先理解它要解决什么问题、条件为什么不能少。</p></div></li>' +
            '<li><span class="principle-num">02</span><div><h3>先自己动手</h3><p>随堂检查先作答再看解析，练习先写过程再展开解答。</p></div></li>' +
            '<li><span class="principle-num">03</span><div><h3>用证明检验理解</h3><p>能举出例子、反例，写出关键推理，才算真正跨过“好像懂了”。</p></div></li>' +
          '</ol>' +
        '</section>' +

        '<div class="home-note">' +
          '<span class="home-note-mark" aria-hidden="true">' + icon('info', 18) + '</span>' +
          '<p><strong>关于“到本科水平”</strong> 这条路线对标数学专业本科核心课程，覆盖 ' + TOTAL_COURSES + ' 门课程与 ' + TOTAL_LESSONS + ' 篇核心讲义，不授予学位。完成全部建议学时约需 ' + TOTAL_HOURS.toLocaleString('zh-CN') + ' 小时；真正的本科核心训练还包括教材通读、大量习题、讨论与写作，通常需要数年。详见 <a class="inline-link" href="#/guide">学习指南</a>。</p>' +
        '</div>' +
      '</div>'
    );
  }

  // ---------------------------------------------------------------------------
  // 课程地图
  // ---------------------------------------------------------------------------
  function renderPath(route) {
    var focusStage = stageById.get(route.query.get('stage'));
    var stageHtml = DATA.stages.map(function (stage) {
      var stats = getStageStats(stage);
      var courses = stats.courses;
      return (
        '<section class="path-stage' + (focusStage && focusStage.id === stage.id ? ' is-targeted' : '') + '" id="stage-' + stage.id + '" style="' + stageStyle(stage) + '">' +
          '<header class="path-stage-head">' +
            '<div class="path-stage-num" aria-hidden="true">' + escapeHtml(stage.numeral) + '</div>' +
            '<div class="path-stage-main">' +
              '<p class="overline">' + escapeHtml(stage.kicker) + ' · STAGE ' + String(stage.index).padStart(2, '0') + '</p>' +
              '<h2>' + escapeHtml(stage.title) + ' <span>' + escapeHtml(stage.subtitle) + '</span></h2>' +
              '<p class="path-stage-desc">' + escapeHtml(stage.description) + '</p>' +
              '<p class="stage-goal"><strong>阶段目标</strong> ' + escapeHtml(stage.goal) + '</p>' +
            '</div>' +
            '<div class="path-stage-side">' +
              '<div class="path-stage-progress"><strong>' + stats.doneCount + ' / ' + stats.lessonCount + '</strong><span>篇讲义已完成</span></div>' +
              '<div class="progress-line" aria-hidden="true"><span style="width:' + stats.percent + '%"></span></div>' +
            '</div>' +
          '</header>' +
          '<div class="course-grid">' + courses.map(courseCard).join('') + '</div>' +
        '</section>'
      );
    }).join('');

    return (
      '<div class="page path-page">' +
        '<header class="page-head">' +
          '<p class="eyebrow"><span class="eyebrow-dot"></span>CURRICULUM MAP</p>' +
          '<h1 class="page-title">课程地图</h1>' +
          '<p class="page-lede">' + DATA.stages.length + ' 个阶段、' + TOTAL_COURSES + ' 门课程、' + TOTAL_LESSONS + ' 篇核心讲义，建议学时约 ' + TOTAL_HOURS.toLocaleString('zh-CN') + ' 小时。每一阶段都列出目标与课程；先修要求写在课程页中，建议按阶段推进，也可在满足先修后跳读。</p>' +
          '<div class="meta-pills"><span>' + icon('layers', 15) + ' ' + DATA.stages.length + ' 个阶段</span><span>' + icon('book', 15) + ' ' + TOTAL_COURSES + ' 门课程</span><span>' + icon('guide', 15) + ' ' + TOTAL_LESSONS + ' 篇讲义</span><span>' + icon('clock', 15) + ' 约 ' + TOTAL_HOURS.toLocaleString('zh-CN') + ' 学时</span></div>' +
        '</header>' +
        stageHtml +
      '</div>'
    );
  }

  // ---------------------------------------------------------------------------
  // 课程页
  // ---------------------------------------------------------------------------
  function renderCourse(route) {
    var course = courseById.get(route.segments[1]);
    if (!course) return { html: renderNotFound(), bind: null, title: '未找到课程 · 拾级' };
    var stage = stageByCourse(course);
    var stats = getCourseStats(course);
    var lessons = course.lessonIds.map(function (id) { return lessonById.get(id); }).filter(Boolean);
    var checkCount = 0;
    var exerciseCount = 0;
    lessons.forEach(function (lesson) { checkCount += (lesson.checks || []).length; exerciseCount += (lesson.exercises || []).length; });
    var ctaLabel = stats.done === 0 ? '开始第一讲' : (stats.allDone ? '从第一讲复习' : '继续学习');
    var nextLesson = stats.nextLesson;

    var lessonRows = lessons.map(function (lesson, index) {
      var done = store.completed.has(lesson.id);
      return (
        '<li>' +
          '<a class="lesson-row' + (done ? ' is-done' : '') + '" href="#/lesson/' + lesson.id + '">' +
            '<span class="lesson-row-index">' + String(index + 1).padStart(2, '0') + '</span>' +
            '<div class="lesson-row-main">' +
              '<div class="lesson-row-title">' + escapeHtml(lesson.title) + (done ? '<span class="lesson-done-mark" aria-label="已完成">' + icon('check', 13) + '</span>' : '') + '</div>' +
              '<p class="lesson-row-summary">' + MR.renderInline(lesson.summary) + '</p>' +
              '<div class="lesson-row-meta"><span>' + icon('clock', 14) + ' 约 ' + lesson.estimatedMinutes + ' 分钟</span><span>' + (lesson.checks || []).length + ' 道随堂检查</span><span>' + (lesson.exercises || []).length + ' 道练习</span></div>' +
            '</div>' +
            '<span class="lesson-row-arrow" aria-hidden="true">' + icon('arrowRight', 18) + '</span>' +
          '</a>' +
        '</li>'
      );
    }).join('');

    var outcomes = course.outcomes.map(function (outcome) { return '<li>' + icon('check', 14) + '<span>' + MR.renderInline(outcome) + '</span></li>'; }).join('');

    var html =
      '<div class="page course-page" style="' + stageStyle(stage) + '">' +
        '<header class="course-hero">' +
          '<div class="course-hero-main">' +
            '<a class="back-link" href="#/path?stage=' + stage.id + '">' + icon('arrowLeft', 15) + ' 返回「' + escapeHtml(stage.title) + '」阶段</a>' +
            '<p class="eyebrow"><span class="eyebrow-dot"></span>' + escapeHtml(stage.kicker) + ' · ' + escapeHtml(course.code) + ' · ' + escapeHtml(course.level) + '</p>' +
            '<h1 class="page-title course-title">' + escapeHtml(course.title) + '</h1>' +
            '<p class="course-subtitle">' + escapeHtml(course.subtitle) + '</p>' +
            '<p class="page-lede">' + escapeHtml(course.description) + '</p>' +
            '<div class="tag-row">' + course.tags.map(function (tag) { return '<span class="tag">' + escapeHtml(tag) + '</span>'; }).join('') + '</div>' +
          '</div>' +
          '<aside class="course-action-card" aria-label="课程进度与开始学习">' +
            '<div class="course-progress-top"><span class="overline">COURSE PROGRESS</span><strong>' + stats.done + '<small> / ' + stats.total + '</small></strong></div>' +
            '<div class="progress-line" aria-hidden="true"><span style="width:' + stats.percent + '%"></span></div>' +
            '<a class="btn btn-primary btn-block" href="#/lesson/' + nextLesson.id + '">' + ctaLabel + icon('arrowRight', 16) + '</a>' +
            '<dl class="course-facts">' +
              '<div><dt>讲义</dt><dd>' + lessons.length + ' 篇</dd></div>' +
              '<div><dt>建议学时</dt><dd>' + course.estimatedHours + ' 小时</dd></div>' +
              '<div><dt>随堂检查</dt><dd>' + checkCount + ' 题</dd></div>' +
              '<div><dt>动手练习</dt><dd>' + exerciseCount + ' 题</dd></div>' +
            '</dl>' +
          '</aside>' +
        '</header>' +
        '<div class="course-layout">' +
          '<section class="course-main" aria-labelledby="courseLessonsTitle">' +
            '<div class="section-head compact"><div><p class="section-kicker">LESSONS</p><h2 id="courseLessonsTitle">课程讲义</h2></div><span class="section-count">' + lessons.length + ' 篇 · 约 ' + course.estimatedHours + ' 小时</span></div>' +
            '<ol class="lesson-list">' + lessonRows + '</ol>' +
          '</section>' +
          '<aside class="course-side">' +
            '<section class="side-card"><p class="overline">OUTCOMES</p><h2>学完你将能够</h2><ul class="outcome-list">' + outcomes + '</ul></section>' +
            '<section class="side-card"><p class="overline">PREREQUISITES</p><h2>先修课程</h2>' + prereqChips(course) + '<p class="side-note">如果先修内容不熟，建议先补齐，或者在遇到障碍时回来复习。</p></section>' +
            '<section class="side-card side-card-tinted"><p class="overline">HOW TO LEARN</p><h2>学习建议</h2><p>先读讲义并完成随堂检查，再独立做练习。标记“已完成”之前，试着合上讲义，用自己的话复述本课的核心定义、一个例子和一个反例。</p></section>' +
          '</aside>' +
        '</div>' +
      '</div>';

    return { html: html, bind: null, title: course.title + ' · 拾级' };
  }

  // ---------------------------------------------------------------------------
  // 讲义页
  // ---------------------------------------------------------------------------
  function renderLesson(route) {
    var lesson = lessonById.get(route.segments[1]);
    if (!lesson) return { html: renderNotFound(), bind: null, title: '未找到讲义 · 拾级' };
    store.lastLessonId = lesson.id;
    saveStore();

    var course = courseById.get(lesson.courseId);
    var stage = stageByCourse(course);
    var adjacent = getAdjacentLessons(lesson);
    var prevLesson = adjacent.prev;
    var nextLesson = adjacent.next;
    var isDone = store.completed.has(lesson.id);
    var checks = lesson.checks || [];
    var exercises = lesson.exercises || [];
    var solvedCount = checks.filter(function (check) { return Boolean(store.solvedChecks[check.id]); }).length;

    var checksHtml = checks.map(function (check, index) { return renderCheckCard(check, index); }).join('');
    var exercisesHtml = exercises.map(function (exercise, index) {
      return (
        '<article class="exercise-card">' +
          '<div class="exercise-head"><span class="exercise-num">练习 ' + String(index + 1).padStart(2, '0') + '</span><span class="level-badge ' + (LEVEL_CLASSES[exercise.level] || 'level-basic') + '">' + escapeHtml(exercise.level) + '</span></div>' +
          '<div class="exercise-prompt prose-compact">' + MR.renderMarkdown(exercise.prompt) + '</div>' +
          '<div class="exercise-details">' +
            '<details class="solution-details"><summary>' + icon('bulb', 16) + ' 查看提示</summary><div class="solution-body prose-compact">' + MR.renderMarkdown(exercise.hint) + '</div></details>' +
            '<details class="solution-details solution-details-answer"><summary>' + icon('book', 16) + ' 查看解答</summary><div class="solution-body prose-compact">' + MR.renderMarkdown(exercise.solution) + '</div></details>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var readingHtml = (lesson.furtherReading || []).map(function (item) {
      return (
        '<li class="reading-item">' +
          '<span class="reading-icon" aria-hidden="true">' + icon('book', 18) + '</span>' +
          '<div class="reading-copy"><strong>' + escapeHtml(item.title) + '</strong><span class="reading-author">' + escapeHtml(item.author) + '</span><p>' + MR.renderInline(item.note) + '</p></div>' +
        '</li>'
      );
    }).join('');

    var objectivesHtml = (lesson.objectives || []).map(function (objective) { return '<li>' + MR.renderInline(objective) + '</li>'; }).join('');
    var takeawaysHtml = (lesson.takeaways || []).map(function (takeaway) { return '<li>' + MR.renderInline(takeaway) + '</li>'; }).join('');

    var html =
      '<div class="reader-layout" style="' + stageStyle(stage) + '">' +
        '<article class="lesson-article">' +
          '<header class="lesson-header">' +
            '<div class="lesson-topline">' +
              '<a class="back-link" href="#/course/' + course.id + '">' + icon('arrowLeft', 15) + ' ' + escapeHtml(course.title) + '</a>' +
              '<span class="lesson-position">第 ' + lesson.order + ' 讲 / 共 ' + course.lessonIds.length + ' 讲</span>' +
            '</div>' +
            '<h1 class="lesson-title">' + escapeHtml(lesson.title) + '</h1>' +
            '<p class="lesson-summary">' + MR.renderInline(lesson.summary) + '</p>' +
            '<div class="lesson-meta-row">' +
              '<span class="meta-chip">' + icon('clock', 15) + ' 约 ' + lesson.estimatedMinutes + ' 分钟</span>' +
              (checks.length ? '<span class="meta-chip" id="lessonChecksMeta">' + icon('checkCircle', 15) + ' 已掌握 ' + solvedCount + ' / ' + checks.length + '</span>' : '') +
              (exercises.length ? '<span class="meta-chip">' + icon('pencil', 15) + ' ' + exercises.length + ' 道练习</span>' : '') +
              '<button class="complete-toggle js-toggle-complete' + (isDone ? ' is-done' : '') + '" type="button" aria-pressed="' + String(isDone) + '">' + (isDone ? icon('check', 15) + '<span>已完成</span>' : '<span>标记为已完成</span>') + '</button>' +
            '</div>' +
          '</header>' +

          '<details class="toc-mobile">' +
            '<summary>' + icon('list', 16) + ' 本讲目录</summary>' +
            '<nav class="toc-links" id="tocMobile" aria-label="本讲目录"></nav>' +
          '</details>' +

          '<section class="objectives-card" id="objectives" aria-labelledby="objectivesTitle">' +
            '<div class="objectives-head"><span class="objectives-icon" aria-hidden="true">' + icon('target', 18) + '</span><h2 id="objectivesTitle">本讲目标</h2></div>' +
            '<ul>' + objectivesHtml + '</ul>' +
          '</section>' +

          '<div class="prose lesson-content" id="lessonContent">' + MR.renderMarkdown(lesson.content) + '</div>' +

          (checks.length ?
            '<section class="lesson-block checks-block" id="checks" aria-labelledby="checksTitle">' +
              '<div class="block-head"><div><p class="section-kicker">CHECK YOUR UNDERSTANDING</p><h2 id="checksTitle">理解检查</h2></div><span class="block-progress" id="checksProgress" aria-live="polite">已掌握 ' + solvedCount + ' / ' + checks.length + '</span></div>' +
              '<p class="block-lede">先独立作答，再提交。答错可以重试；答对后会显示完整解析，并记录为已掌握。</p>' +
              '<div class="check-list">' + checksHtml + '</div>' +
            '</section>' : '') +

          (exercises.length ?
            '<section class="lesson-block exercises-block" id="exercises" aria-labelledby="exercisesTitle">' +
              '<div class="block-head"><div><p class="section-kicker">PRACTICE</p><h2 id="exercisesTitle">动手练习</h2></div><span class="block-progress">' + exercises.length + ' 题</span></div>' +
              '<p class="block-lede">先独立思考，在纸上写下过程，再展开提示与解答。看懂解答不算完成，能独立重做才算。</p>' +
              '<div class="exercise-list">' + exercisesHtml + '</div>' +
            '</section>' : '') +

          ((lesson.takeaways || []).length ?
            '<section class="lesson-block takeaways-block" id="takeaways" aria-labelledby="takeawaysTitle">' +
              '<p class="overline overline-light">TAKEAWAYS</p>' +
              '<h2 id="takeawaysTitle">本讲要点</h2>' +
              '<ul class="takeaways-list">' + takeawaysHtml + '</ul>' +
            '</section>' : '') +

          (readingHtml ?
            '<section class="lesson-block reading-block" id="reading" aria-labelledby="readingTitle">' +
              '<p class="section-kicker">FURTHER READING</p>' +
              '<h2 id="readingTitle">延伸阅读</h2>' +
              '<ul class="reading-list">' + readingHtml + '</ul>' +
            '</section>' : '') +

          '<section class="lesson-block notes-block" id="notes" aria-labelledby="notesTitle">' +
            '<div class="block-head"><div><p class="section-kicker">NOTEBOOK</p><h2 id="notesTitle">我的笔记</h2></div><span class="note-status" id="noteStatus">' + (store.notes[lesson.id] ? '已保存在本机' : '自动保存在本机') + '</span></div>' +
            '<p class="block-lede">写下疑问、自己的例子，或还没想通的地方。笔记只保存在这台设备的浏览器里。</p>' +
            '<textarea class="notes-input" id="lessonNotes" placeholder="在这里写下你的思考…" spellcheck="false" aria-label="本讲笔记"></textarea>' +
          '</section>' +

          '<div class="lesson-finish">' +
            '<div class="lesson-finish-copy"><p class="overline">FINISH THIS LESSON</p><p id="finishMessage"></p></div>' +
            '<div class="lesson-finish-actions">' +
              (prevLesson ? '<a class="btn btn-outline" href="#/lesson/' + prevLesson.id + '">' + icon('arrowLeft', 16) + ' 上一讲</a>' : '') +
              '<button class="btn btn-primary js-complete-next" type="button"></button>' +
            '</div>' +
          '</div>' +
        '</article>' +

        '<aside class="lesson-toc" aria-label="本讲目录">' +
          '<div class="toc-card">' +
            '<p class="toc-title">' + icon('list', 15) + ' 本讲目录</p>' +
            '<nav class="toc-links" id="tocDesktop" aria-label="本讲目录"></nav>' +
          '</div>' +
        '</aside>' +
      '</div>';

    return {
      html: html,
      title: lesson.title + ' · 拾级',
      bind: function () { bindLesson(lesson, prevLesson, nextLesson); },
    };
  }

  function renderCheckCard(check, index) {
    var saved = store.solvedChecks[check.id];
    var solved = Boolean(saved);
    var typeLabel = check.type === 'single' ? '单选题' : check.type === 'multiple' ? '多选题' : '填空题';
    var bodyHtml = '';

    if (check.type === 'input') {
      var inputValue = solved ? String(saved.selected == null ? '' : saved.selected) : '';
      bodyHtml =
        '<div class="check-input-wrap">' +
          '<input class="check-input' + (solved ? ' is-correct' : '') + '" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + escapeHtml(check.placeholder || '输入答案') + '" aria-label="第 ' + (index + 1) + ' 题答案" value="' + escapeHtml(inputValue) + '"' + (solved ? ' disabled' : '') + '>' +
        '</div>';
    } else {
      var selectedList = solved ? (Array.isArray(saved.selected) ? saved.selected : [saved.selected]) : [];
      var answerIndices = check.type === 'single' ? [check.answer] : check.answer;
      bodyHtml =
        '<div class="check-options" role="' + (check.type === 'single' ? 'radiogroup' : 'group') + '" aria-label="选项">' +
          check.options.map(function (option, optionIndex) {
            var selected = selectedList.indexOf(optionIndex) !== -1;
            var isAnswer = answerIndices.indexOf(optionIndex) !== -1;
            var optionText = String(option).replace(/^\s*[A-F][.．、:：]\s*/, '');
            var optionLetter = String.fromCharCode(65 + optionIndex);
            var classes = ['check-option'];
            if (selected) classes.push('is-selected');
            if (solved && isAnswer) classes.push('is-correct');
            if (solved && selected && !isAnswer) classes.push('is-wrong');
            return (
              '<button class="' + classes.join(' ') + '" type="button" data-option-index="' + optionIndex + '" role="' + (check.type === 'single' ? 'radio' : 'checkbox') + '" aria-checked="' + String(selected) + '"' + (solved ? ' disabled' : '') + '>' +
                '<span class="option-mark" aria-hidden="true"></span>' +
                '<span class="option-letter">' + optionLetter + '</span>' +
                '<span class="option-text">' + MR.renderInline(optionText) + '</span>' +
              '</button>'
            );
          }).join('') +
        '</div>';
    }

    return (
      '<article class="check-card' + (solved ? ' is-solved' : '') + '" data-check-id="' + escapeHtml(check.id) + '" data-check-type="' + check.type + '">' +
        '<div class="check-head">' +
          '<div class="check-label"><span class="check-num">' + String(index + 1).padStart(2, '0') + '</span><span class="check-type">' + typeLabel + '</span></div>' +
          '<span class="check-status">' + (solved ? icon('check', 14) + ' 已掌握' : '待作答') + '</span>' +
        '</div>' +
        '<div class="check-question prose-compact">' + MR.renderMarkdown(check.question) + '</div>' +
        bodyHtml +
        '<div class="check-actions">' +
          '<button class="btn btn-primary btn-sm check-submit" type="button"' + (solved ? ' hidden' : ' disabled') + '>提交答案</button>' +
          (solved ? '' : '<span class="check-actions-note">' + (check.type === 'input' ? '填写后提交，答对显示解析' : '选择后提交，答对显示解析') + '</span>') +
        '</div>' +
        '<div class="check-feedback' + (solved ? ' is-correct' : '') + '"' + (solved ? '' : ' hidden') + ' role="status" aria-live="polite">' +
          (solved ? '<div class="feedback-head">' + icon('checkCircle', 16) + '<strong>回答正确 · 已掌握</strong></div><div class="feedback-explanation">' + MR.renderMarkdown(check.explanation) + '</div>' : '') +
        '</div>' +
      '</article>'
    );
  }

  function normalizeAnswer(value) {
    return String(value == null ? '' : value)
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[−–—]/g, '-')
      .replace(/π/g, 'pi')
      .replace(/∞/g, 'infinity')
      .replace(/\s+/g, '')
      .replace(/[。]+$/g, '');
  }

  function isCheckCorrect(check, selected) {
    if (check.type === 'single') return Number(selected) === check.answer;
    if (check.type === 'multiple') {
      var chosen = Array.isArray(selected) ? selected.slice().sort(function (a, b) { return a - b; }) : [];
      var answer = check.answer.slice().sort(function (a, b) { return a - b; });
      return chosen.length === answer.length && chosen.every(function (value, index) { return value === answer[index]; });
    }
    var normalized = normalizeAnswer(selected);
    return (check.accepted || []).some(function (accepted) { return normalizeAnswer(accepted) === normalized; });
  }

  function updateCheckProgressUI(lesson) {
    var checks = lesson.checks || [];
    var solved = checks.filter(function (check) { return Boolean(store.solvedChecks[check.id]); }).length;
    var progressEl = document.getElementById('checksProgress');
    if (progressEl) progressEl.textContent = '已掌握 ' + solved + ' / ' + checks.length;
    var metaEl = document.getElementById('lessonChecksMeta');
    if (metaEl) metaEl.innerHTML = icon('checkCircle', 15) + ' 已掌握 ' + solved + ' / ' + checks.length;
  }

  function bindLesson(lesson, prevLesson, nextLesson) {
    var checks = lesson.checks || [];
    var checkStates = new Map();
    var cards = Array.from(viewEl.querySelectorAll('.check-card'));

    // ---- 完成状态 ----
    function finishMessageText(isDone) {
      if (isDone) {
        return nextLesson
          ? '本讲已完成。下一讲是「' + nextLesson.title + '」。'
          : '本讲已完成，主线课程的最后一站也走完了。';
      }
      return '读完了吗？把它标记为已完成，学习进度会记录在学习总览里。';
    }

    function nextButtonHtml(isDone) {
      var label;
      if (nextLesson) label = isDone ? '继续下一讲' : '完成本讲，继续下一讲';
      else label = isDone ? '返回学习总览' : '完成本讲，返回总览';
      return label + icon('arrowRight', 16);
    }

    function updateCompletionUI() {
      var isDone = store.completed.has(lesson.id);
      var toggle = viewEl.querySelector('.js-toggle-complete');
      if (toggle) {
        toggle.classList.toggle('is-done', isDone);
        toggle.setAttribute('aria-pressed', String(isDone));
        toggle.innerHTML = isDone ? icon('check', 15) + '<span>已完成</span>' : '<span>标记为已完成</span>';
      }
      var finishMessage = document.getElementById('finishMessage');
      if (finishMessage) finishMessage.textContent = finishMessageText(isDone);
      var nextButton = viewEl.querySelector('.js-complete-next');
      if (nextButton) nextButton.innerHTML = nextButtonHtml(isDone);
    }

    function setLessonCompleted(nextValue) {
      if (nextValue) store.completed.add(lesson.id);
      else store.completed.delete(lesson.id);
      saveStore();
      updateProgressUI();
      updateCompletionUI();
    }

    viewEl.querySelectorAll('.js-toggle-complete').forEach(function (button) {
      button.addEventListener('click', function () {
        setLessonCompleted(!store.completed.has(lesson.id));
      });
    });

    var completeNextButton = viewEl.querySelector('.js-complete-next');
    if (completeNextButton) {
      completeNextButton.addEventListener('click', function () {
        if (!store.completed.has(lesson.id)) {
          store.completed.add(lesson.id);
          saveStore();
        }
        if (nextLesson) navigate('/lesson/' + nextLesson.id);
        else navigate('/');
      });
    }
    updateCompletionUI();

    // ---- 随堂检查 ----
    function clearWrongState(card, check) {
      card.classList.remove('has-error');
      var input = card.querySelector('.check-input');
      if (input) {
        input.classList.remove('is-wrong');
        input.removeAttribute('aria-invalid');
      }
      var feedback = card.querySelector('.check-feedback');
      if (feedback) {
        feedback.hidden = true;
        feedback.className = 'check-feedback';
        feedback.innerHTML = '';
      }
    }

    function syncOptions(card, check, selected) {
      var chosen = check.type === 'multiple' ? selected : [selected];
      card.querySelectorAll('.check-option').forEach(function (optionButton) {
        var idx = Number(optionButton.dataset.optionIndex);
        var isSelected = chosen.indexOf(idx) !== -1;
        optionButton.classList.toggle('is-selected', isSelected);
        optionButton.setAttribute('aria-checked', String(isSelected));
      });
    }

    function syncSubmitState(card, check, selected) {
      var submit = card.querySelector('.check-submit');
      if (!submit) return;
      var hasSelection;
      if (check.type === 'single') hasSelection = selected !== null && selected !== undefined;
      else if (check.type === 'multiple') hasSelection = Array.isArray(selected) && selected.length > 0;
      else hasSelection = String(selected == null ? '' : selected).trim().length > 0;
      submit.disabled = !hasSelection;
    }

    function showWrongFeedback(card, check) {
      card.classList.add('has-error');
      var feedback = card.querySelector('.check-feedback');
      if (feedback) {
        feedback.hidden = false;
        feedback.className = 'check-feedback is-wrong';
        feedback.innerHTML = '<div class="feedback-head">' + icon('info', 16) + '<strong>还差一点，再检查一下</strong></div><div class="feedback-note">重新选择或修改答案后再提交；答对后会显示完整解析。</div>';
      }
      if (check.type === 'input') {
        var input = card.querySelector('.check-input');
        if (input) {
          input.classList.add('is-wrong');
          input.setAttribute('aria-invalid', 'true');
        }
      }
    }

    function markSolved(card, check, selected) {
      var selectedValue = selected;
      if (check.type === 'multiple') selectedValue = selected.slice().sort(function (a, b) { return a - b; });
      store.solvedChecks[check.id] = { selected: selectedValue, solvedAt: Date.now() };
      saveStore();
      card.classList.remove('has-error');
      card.classList.add('is-solved');
      var status = card.querySelector('.check-status');
      if (status) status.innerHTML = icon('check', 14) + ' 已掌握';
      var submit = card.querySelector('.check-submit');
      if (submit) submit.hidden = true;
      var note = card.querySelector('.check-actions-note');
      if (note) note.remove();
      if (check.type === 'input') {
        var input = card.querySelector('.check-input');
        if (input) {
          input.disabled = true;
          input.classList.remove('is-wrong');
          input.classList.add('is-correct');
          input.removeAttribute('aria-invalid');
        }
      } else {
        card.querySelectorAll('.check-option').forEach(function (optionButton) {
          var idx = Number(optionButton.dataset.optionIndex);
          var isAnswer = check.type === 'single' ? idx === check.answer : check.answer.indexOf(idx) !== -1;
          var isSelected = check.type === 'single' ? idx === Number(selected) : selected.indexOf(idx) !== -1;
          optionButton.disabled = true;
          optionButton.classList.toggle('is-correct', isAnswer);
          optionButton.classList.toggle('is-selected', isSelected);
          optionButton.classList.toggle('is-wrong', isSelected && !isAnswer);
          optionButton.setAttribute('aria-checked', String(isSelected));
        });
      }
      var feedback = card.querySelector('.check-feedback');
      if (feedback) {
        feedback.hidden = false;
        feedback.className = 'check-feedback is-correct';
        feedback.innerHTML = '<div class="feedback-head">' + icon('checkCircle', 16) + '<strong>回答正确 · 已掌握</strong></div><div class="feedback-explanation">' + MR.renderMarkdown(check.explanation) + '</div>';
      }
      updateCheckProgressUI(lesson);
    }

    checks.forEach(function (check) {
      var card = cards.find(function (item) { return item.dataset.checkId === check.id; });
      if (!card) return;

      if (store.solvedChecks[check.id]) {
        var saved = store.solvedChecks[check.id];
        if (check.type === 'single') checkStates.set(check.id, saved.selected);
        else if (check.type === 'multiple') checkStates.set(check.id, Array.isArray(saved.selected) ? saved.selected.slice() : []);
        else checkStates.set(check.id, String(saved.selected == null ? '' : saved.selected));
        return;
      }

      var initial;
      if (check.type === 'single') initial = null;
      else if (check.type === 'multiple') initial = [];
      else initial = '';
      checkStates.set(check.id, initial);

      var submit = card.querySelector('.check-submit');
      var input = card.querySelector('.check-input');
      var optionButtons = Array.from(card.querySelectorAll('.check-option'));

      function submitAnswer() {
        if (card.classList.contains('is-solved')) return;
        var selected = checkStates.get(check.id);
        if (isCheckCorrect(check, selected)) markSolved(card, check, selected);
        else showWrongFeedback(card, check);
      }

      optionButtons.forEach(function (optionButton) {
        optionButton.addEventListener('click', function () {
          if (card.classList.contains('is-solved')) return;
          var idx = Number(optionButton.dataset.optionIndex);
          var current = checkStates.get(check.id);
          if (check.type === 'single') {
            current = idx;
          } else {
            var next = current.slice();
            var at = next.indexOf(idx);
            if (at === -1) next.push(idx);
            else next.splice(at, 1);
            next.sort(function (a, b) { return a - b; });
            current = next;
          }
          checkStates.set(check.id, current);
          syncOptions(card, check, current);
          syncSubmitState(card, check, current);
          clearWrongState(card, check);
        });
        if (check.type === 'single') {
          optionButton.addEventListener('keydown', function (event) {
            if (event.key !== 'ArrowDown' && event.key !== 'ArrowRight' && event.key !== 'ArrowUp' && event.key !== 'ArrowLeft') return;
            event.preventDefault();
            var currentIndex = Number(optionButton.dataset.optionIndex);
            var direction = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
            var nextButton = optionButtons[(currentIndex + direction + optionButtons.length) % optionButtons.length];
            if (nextButton && !nextButton.disabled) {
              nextButton.focus();
              nextButton.click();
            }
          });
        }
      });

      if (check.type === 'input' && input) {
        input.addEventListener('input', function () {
          checkStates.set(check.id, input.value);
          syncSubmitState(card, check, input.value);
          clearWrongState(card, check);
        });
        input.addEventListener('keydown', function (event) {
          if (event.key === 'Enter') {
            event.preventDefault();
            if (submit && !submit.disabled) submitAnswer();
          }
        });
      }

      if (submit) submit.addEventListener('click', submitAnswer);
      if (check.type !== 'input') syncOptions(card, check, checkStates.get(check.id));
      syncSubmitState(card, check, checkStates.get(check.id));
    });

    // ---- 笔记 ----
    var notesInput = document.getElementById('lessonNotes');
    var noteStatus = document.getElementById('noteStatus');
    if (notesInput) {
      notesInput.value = store.notes[lesson.id] || '';
      notesInput.addEventListener('input', function () {
        var value = notesInput.value;
        if (value.trim() === '') delete store.notes[lesson.id];
        else store.notes[lesson.id] = value;
        saveStore();
        if (noteStatus) {
          var now = new Date();
          noteStatus.textContent = '已自动保存 · ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
        }
      });
    }

    // ---- 本讲目录与滚动高亮 ----
    var cleanupToc = setupLessonToc(lesson);
    setViewCleanup(cleanupToc);
  }

  function setupLessonToc(lesson) {
    var contentEl = viewEl.querySelector('.lesson-content');
    var headings = contentEl ? Array.from(contentEl.querySelectorAll('h2, h3')) : [];
    var entries = [{ id: 'objectives', label: '本讲目标', level: 2 }];
    headings.forEach(function (heading, index) {
      heading.id = 'lesson-section-' + (index + 1);
      heading.tabIndex = -1;
      var clone = heading.cloneNode(true);
      clone.querySelectorAll('.katex-mathml').forEach(function (node) { node.remove(); });
      var label = (clone.textContent || '').replace(/\s+/g, ' ').trim();
      entries.push({ id: heading.id, label: label || '小节', level: heading.tagName === 'H2' ? 2 : 3 });
    });
    if ((lesson.checks || []).length) entries.push({ id: 'checks', label: '理解检查', level: 2 });
    if ((lesson.exercises || []).length) entries.push({ id: 'exercises', label: '动手练习', level: 2 });
    if ((lesson.takeaways || []).length) entries.push({ id: 'takeaways', label: '本讲要点', level: 2 });
    if ((lesson.furtherReading || []).length) entries.push({ id: 'reading', label: '延伸阅读', level: 2 });
    entries.push({ id: 'notes', label: '我的笔记', level: 2 });

    entries.forEach(function (entry) {
      var el = document.getElementById(entry.id);
      if (el && entry.id !== 'objectives' && entry.id !== 'notes') el.tabIndex = -1;
    });

    var linksHtml = entries.map(function (entry) {
      return '<a class="toc-link toc-level-' + entry.level + '" href="#' + entry.id + '" data-toc-target="' + entry.id + '">' + escapeHtml(entry.label) + '</a>';
    }).join('');
    var desktop = document.getElementById('tocDesktop');
    var mobile = document.getElementById('tocMobile');
    if (desktop) desktop.innerHTML = linksHtml;
    if (mobile) mobile.innerHTML = linksHtml;

    var links = Array.from(viewEl.querySelectorAll('.toc-link'));
    var ticking = false;

    function updateActive() {
      var activeId = entries.length ? entries[0].id : null;
      for (var i = 0; i < entries.length; i += 1) {
        var el = document.getElementById(entries[i].id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 132) activeId = entries[i].id;
        else break;
      }
      links.forEach(function (link) {
        link.classList.toggle('is-active', link.dataset.tocTarget === activeId);
      });
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        updateActive();
        ticking = false;
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateActive();

    return function cleanup() {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }

  // ---------------------------------------------------------------------------
  // 学习指南
  // ---------------------------------------------------------------------------
  function renderGuide() {
    var total = getTotalStats();
    var notesCount = Object.keys(store.notes).length;
    return (
      '<div class="page guide-page">' +
        '<header class="page-head guide-head">' +
          '<p class="eyebrow"><span class="eyebrow-dot"></span>STUDY GUIDE</p>' +
          '<h1 class="page-title">学习指南</h1>' +
          '<p class="page-lede">怎样把一条很长的路，走成每一天都能完成的一小步。这里有路线说明、学习节奏、覆盖边界，以及如何使用这个网站。</p>' +
        '</header>' +

        '<section class="guide-honesty">' +
          '<div class="guide-honesty-mark" aria-hidden="true">“</div>' +
          '<div><h2>先说清楚</h2><p>这是一条<strong>对标数学专业本科核心课程</strong>的自学路线，不是学位项目。我们提供精心编排的核心讲义、理解检查、练习与延伸阅读；但真正的数学能力来自合上页面之后的演算、证明、卡住、再想通。没有任何网站能代替这个过程。</p><p>完成全部建议学时约需 <strong>' + TOTAL_HOURS.toLocaleString('zh-CN') + ' 小时</strong>（含教材阅读、习题与复习）。按每周 10–12 小时投入，大约需要 2.5–3 年；从零基础、同时认真做教材习题，留出 3–4 年更现实。</p></div>' +
        '</section>' +

        '<section class="guide-section" aria-labelledby="principlesTitle">' +
          '<div class="section-head compact"><div><p class="section-kicker">PRINCIPLES</p><h2 id="principlesTitle">六条学习原则</h2></div></div>' +
          '<div class="guide-principles">' +
            '<article class="guide-principle"><span class="guide-num">01</span><h3>先自己动手，再看解答</h3><p>随堂检查先作答再看解析；练习先写过程，再展开提示。看懂别人的解答，和自己在空白纸上写出来，是两种完全不同的能力。</p></article>' +
            '<article class="guide-principle"><span class="guide-num">02</span><h3>每个概念都配例子与反例</h3><p>学一个定义，就找一个满足它的例子、一个不满足它的反例。做证明时，先问“如果去掉这个条件，会发生什么”。</p></article>' +
            '<article class="guide-principle"><span class="guide-num">03</span><h3>把错题当成地图</h3><p>错误不是要遮起来的失败，而是精确指出哪一步还没懂。单独记下错题：错在哪、为什么错、下次如何识别同类陷阱。</p></article>' +
            '<article class="guide-principle"><span class="guide-num">04</span><h3>交错练习，定期回头</h3><p>不要连续刷完一章就永远离开。隔一天、隔一周、隔一个月各回头做几道题，比连续重复更能形成长期记忆。</p></article>' +
            '<article class="guide-principle"><span class="guide-num">05</span><h3>每门课选一本主教材</h3><p>讲义负责搭骨架和解释动机，教材负责展开细节与提供习题。每门课选一本主教材从头读到相关章节，不要同时铺开七八本书。</p></article>' +
            '<article class="guide-principle"><span class="guide-num">06</span><h3>写出来，讲出来</h3><p>每周选一个定理，尝试完整写出证明；或把本周学到的内容讲给一个假想的同学听。表达会暴露“好像懂了”的地方。</p></article>' +
          '</div>' +
        '</section>' +

        '<section class="guide-section" aria-labelledby="loopTitle">' +
          '<div class="section-head compact"><div><p class="section-kicker">THE STUDY LOOP</p><h2 id="loopTitle">学一讲的完整循环</h2></div></div>' +
          '<div class="guide-loop">' +
            '<div class="loop-step"><span class="loop-index">1</span><div><h3>先扫读目标</h3><p>花两分钟看本讲目标，带着问题开始读，而不是被动地从第一行读到末尾。</p></div></div>' +
            '<div class="loop-step"><span class="loop-index">2</span><div><h3>读正文，动笔推</h3><p>遇到定义和定理，先遮住结论猜一猜；遇到计算，先在纸上算再对照。读完后合上讲义，用自己的话复述主线。</p></div></div>' +
            '<div class="loop-step"><span class="loop-index">3</span><div><h3>做随堂检查与练习</h3><p>先完成检查，再独立做练习。卡住时先看提示，不要立刻看完整解答；做完后对比自己的步骤与解答的差别。</p></div></div>' +
            '<div class="loop-step"><span class="loop-index">4</span><div><h3>回到教材做习题</h3><p>把讲义对应到主教材章节，选做 5–10 道不同难度的题。数学不是读懂就会的，手算和证明的题量决定了你的上限。</p></div></div>' +
            '<div class="loop-step"><span class="loop-index">5</span><div><h3>写笔记，标记完成</h3><p>用“我的笔记”记录你的问题、反例和一句话总结。完成本讲后标记完成，再进入下一讲；一周后回头复习。</p></div></div>' +
          '</div>' +
        '</section>' +

        '<section class="guide-section" aria-labelledby="paceTitle">' +
          '<div class="section-head compact"><div><p class="section-kicker">PACE</p><h2 id="paceTitle">时间与节奏</h2></div><p class="section-side">按每周 10–12 小时估计；少一些时间，就把总时长按比例拉长。</p></div>' +
          '<div class="table-scroll"><table class="guide-table">' +
            '<thead><tr><th>阶段</th><th>内容</th><th>建议学时</th><th>参考用时</th></tr></thead>' +
            '<tbody>' +
              DATA.stages.map(function (stage) {
                var stats = getStageStats(stage);
                var hours = stats.courses.reduce(function (sum, course) { return sum + course.estimatedHours; }, 0);
                return '<tr><td><strong>' + escapeHtml(stage.numeral) + ' · ' + escapeHtml(stage.title) + '</strong></td><td>' + escapeHtml(stage.subtitle) + '</td><td>' + hours + ' h</td><td>约 ' + (hours < 150 ? '2–3' : hours < 250 ? '4–6' : hours < 380 ? '6–8' : hours < 430 ? '7–9' : '5–7') + ' 个月</td></tr>';
              }).join('') +
              '<tr class="guide-table-total"><td><strong>合计</strong></td><td>5 个阶段</td><td><strong>' + TOTAL_HOURS.toLocaleString('zh-CN') + ' h</strong></td><td><strong>约 2.5–3 年</strong></td></tr>' +
            '</tbody>' +
          '</table></div>' +
          '<p class="guide-note">这张表只是主线路的粗略估计，不包含你为了真正掌握内容而做的额外习题、重读和讨论。允许自己慢下来；快而不懂，最后要花更多时间补。若某门课是第一次接触，建议把该阶段用时上调 30%–50%。</p>' +
        '</section>' +

        '<section class="guide-section" aria-labelledby="masteryTitle">' +
          '<div class="section-head compact"><div><p class="section-kicker">MASTERY</p><h2 id="masteryTitle">怎样判断自己真的学会了</h2></div></div>' +
          '<div class="mastery-grid">' +
            '<div class="mastery-card"><span class="mastery-icon">' + icon('pencil', 20) + '</span><h3>能复述</h3><p>合上讲义，用自己的话解释定义、定理和它要解决的问题，不照抄原文。</p></div>' +
            '<div class="mastery-card"><span class="mastery-icon">' + icon('target', 20) + '</span><h3>能举例</h3><p>能构造满足定义的例子、典型例子，以及说明条件必要的反例。</p></div>' +
            '<div class="mastery-card"><span class="mastery-icon">' + icon('book', 20) + '</span><h3>能证明</h3><p>能在不看书的情况下写出关键证明，解释每一步为什么成立，并检查边界情况。</p></div>' +
            '<div class="mastery-card"><span class="mastery-icon">' + icon('search', 20) + '</span><h3>能做新题</h3><p>面对没见过的题，能选择合适的概念、构造辅助对象或反证，而不是只套例题步骤。</p></div>' +
          '</div>' +
        '</section>' +

        '<section class="guide-section" aria-labelledby="scopeTitle">' +
          '<div class="section-head compact"><div><p class="section-kicker">SCOPE &amp; LIMITS</p><h2 id="scopeTitle">覆盖范围与边界</h2></div></div>' +
          '<div class="scope-grid">' +
            '<div class="scope-card scope-covered"><h3>' + icon('checkCircle', 18) + ' 这条路线覆盖什么</h3><ul>' +
              '<li>数学分析（实数、极限、连续、微分、积分、级数、测度与 Lebesgue 积分）</li>' +
              '<li>线性代数、抽象代数（群、环、域）与 Galois 理论</li>' +
              '<li>点集拓扑、微分几何、代数拓扑与泛函分析</li>' +
              '<li>概率论、数理统计与随机过程</li>' +
              '<li>常微分方程、偏微分方程、数值分析与最优化</li>' +
              '<li>初等数论、离散数学与组合、数学建模</li>' +
              '<li>初等数学到微积分的完整桥梁，以及数学史与现代方向导览</li>' +
            '</ul></div>' +
            '<div class="scope-card scope-uncovered"><h3>' + icon('info', 18) + ' 它不能替代什么</h3><ul>' +
              '<li>正式的学位、成绩单、推荐信或学历认证</li>' +
              '<li>本科通识课程、物理/计算机等跨学科必修，以及各校不同的选修要求</li>' +
              '<li>教师对证明与作业的逐题批改、答疑和论文指导</li>' +
              '<li>高年级专题课的全部细节（本站部分高阶内容是导览，需按延伸阅读深入）</li>' +
              '<li>“光看就能学会”的错觉：本站讲义只是路线与脚手架，习题量必须由你补上</li>' +
            '</ul></div>' +
          '</div>' +
          '<p class="guide-note">如果你希望达到“数学专业本科毕业”的完整训练，应该把本站当作自学路线与讲义，同时配合目标院校的课程大纲、指定教材、习题课与写作训练；有条件的话，寻找老师、同学或学习小组定期讨论与批改证明。</p>' +
        '</section>' +

        '<section class="guide-section" aria-labelledby="readingTitle">' +
          '<div class="section-head compact"><div><p class="section-kicker">BOOKS</p><h2 id="readingTitle">怎么选教材</h2></div></div>' +
          '<div class="guide-reading-grid">' +
            '<div class="guide-reading-col"><h3>一门课，一本主教材</h3><p>每门课只选一本主教材。先看目录与前言，确认它覆盖本阶段核心内容；读到相关章节就做题。讲义里的“延伸阅读”给了每讲的起点，不必一次买齐。</p><p>基础阶段可考虑《普林斯顿微积分读本》、Lang 的 <em>Basic Mathematics</em>、Gelfand 的代数与三角书；分析与代数阶段，Rudin、Tao、Artin、Dummit–Foote 等都是常见的标准选择。</p></div>' +
            '<div class="guide-reading-col"><h3>英语与数学阅读</h3><p>高阶课程不可避免地需要读英文教材。不必等到“英语很好”才开始，选一本排版清楚、习题丰富的经典教材，从你学过的主题读起，先习惯定义—定理—证明的节奏，再逐步提速。</p><p>每讲末尾的延伸阅读只给可靠、常用的书；先读一本，完成其中的核心习题，再扩展。</p></div>' +
            '<div class="guide-reading-col"><h3>抵制“收藏更多资源”的冲动</h3><p>收藏十门课的视频、下载二十本 PDF，不会让数学自动进入头脑。选一本，读进去，做题，卡住，再查资料。你真正需要的是深入，而不是更多的入口。</p></div>' +
          '</div>' +
        '</section>' +

        '<section class="guide-section guide-data" aria-labelledby="dataTitle">' +
          '<div class="guide-data-head"><div><p class="section-kicker">YOUR DATA</p><h2 id="dataTitle">学习数据</h2></div><span class="data-pill">只保存在本机浏览器</span></div>' +
          '<p class="guide-data-lede">当前已完成 <strong>' + total.doneLessons + ' / ' + TOTAL_LESSONS + '</strong> 篇讲义，掌握 <strong>' + total.solvedChecks + ' / ' + TOTAL_CHECKS + '</strong> 道随堂检查，保存了 <strong>' + notesCount + '</strong> 篇笔记。清除浏览器站点数据会丢失这些记录，如需保留请勿清理本站点数据。</p>' +
          '<div class="guide-data-actions">' +
            '<button class="btn btn-outline" id="resetProgressBtn" type="button">' + icon('reset', 16) + ' 重置学习进度（保留笔记）</button>' +
            '<button class="btn btn-outline btn-danger-outline" id="clearNotesBtn" type="button">' + icon('pencil', 16) + ' 清空全部笔记</button>' +
          '</div>' +
          '<p class="guide-note">“重置学习进度”会清除已完成讲义、已掌握检查与继续学习位置，但保留你的笔记。操作前会再次确认。</p>' +
        '</section>' +

        '<div class="guide-quote">' +
          '<p>“数学不是天赋的表演，而是一种可以被训练的思考方式。”</p>' +
          '<a class="btn btn-primary" href="#/path">回到课程地图' + icon('arrowRight', 16) + '</a>' +
        '</div>' +
      '</div>'
    );
  }

  function bindGuide() {
    var resetBtn = document.getElementById('resetProgressBtn');
    var clearNotesBtn = document.getElementById('clearNotesBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (!window.confirm('确定要重置学习进度吗？\n已完成讲义、已掌握检查和继续学习位置会被清除，笔记会保留。此操作无法撤销。')) return;
        store.completed.clear();
        store.solvedChecks = {};
        store.lastLessonId = null;
        saveStore();
        renderRoute();
        showToast('学习进度已重置，笔记已保留');
      });
    }
    if (clearNotesBtn) {
      clearNotesBtn.addEventListener('click', function () {
        if (!window.confirm('确定要清空全部笔记吗？此操作无法撤销。')) return;
        store.notes = {};
        saveStore();
        renderRoute();
        showToast('全部笔记已清空');
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 未找到
  // ---------------------------------------------------------------------------
  function renderNotFound() {
    return (
      '<div class="not-found">' +
        '<p class="overline">404 · OFF THE MAP</p>' +
        '<h1 class="page-title">这一页不在课程地图里。</h1>' +
        '<p class="page-lede">可能是链接写错了，或对应的内容已经调整。回到课程地图，继续往上走。</p>' +
        '<div class="hero-actions"><a class="btn btn-primary" href="#/path">查看课程地图' + icon('arrowRight', 16) + '</a><a class="btn btn-outline" href="#/">回到学习总览</a></div>' +
      '</div>'
    );
  }

  // ---------------------------------------------------------------------------
  // 搜索
  // ---------------------------------------------------------------------------
  function buildSearchIndex() {
    if (searchIndex) return;
    searchIndex = [];
    DATA.courses.forEach(function (course) {
      var stage = stageByCourse(course);
      searchIndex.push({
        type: 'course',
        id: course.id,
        title: course.title,
        context: '课程 · ' + stage.title + ' · ' + course.code,
        snippet: course.description,
        searchText: [course.title, course.subtitle, course.description, course.outcomes.join(' '), course.tags.join(' '), course.code, stage.title, stage.kicker].join(' ').toLowerCase(),
        href: '#/course/' + course.id,
      });
    });
    orderedLessons.forEach(function (lesson) {
      var course = courseById.get(lesson.courseId);
      var stage = stageByCourse(course);
      searchIndex.push({
        type: 'lesson',
        id: lesson.id,
        title: lesson.title,
        context: '讲义 · ' + stage.title + ' · ' + course.title,
        snippet: lesson.summary,
        searchText: [
          lesson.title,
          lesson.summary,
          (lesson.objectives || []).join(' '),
          (lesson.takeaways || []).join(' '),
          lesson.content || '',
          (lesson.checks || []).map(function (check) { return check.question + ' ' + (check.options || []).join(' '); }).join(' '),
          course.title,
          stage.title,
        ].join(' ').toLowerCase(),
        href: '#/lesson/' + lesson.id,
      });
    });
  }

  function renderSearchGroup(title, items) {
    if (!items.length) return '';
    return (
      '<section class="search-group">' +
        '<p class="search-group-title">' + title + ' <span>' + items.length + '</span></p>' +
        items.map(function (item) {
          var index = searchItems.indexOf(item);
          return (
            '<a class="search-result" href="' + item.href + '" data-search-index="' + index + '">' +
              '<span class="search-result-type search-type-' + item.type + '">' + (item.type === 'course' ? '课程' : '讲义') + '</span>' +
              '<span class="search-result-main"><strong>' + escapeHtml(item.title) + '</strong><span class="search-result-context">' + escapeHtml(item.context) + '</span><span class="search-result-snippet">' + escapeHtml(item.snippet) + '</span></span>' +
              '<span class="search-result-arrow" aria-hidden="true">' + icon('arrowRight', 16) + '</span>' +
            '</a>'
          );
        }).join('') +
      '</section>'
    );
  }

  function renderQuickLinks() {
    var next = getNextLesson();
    var quick = [];
    if (next) {
      quick.push({ type: 'lesson', title: next.title, context: '继续学习 · ' + (courseById.get(next.courseId) || {}).title, snippet: next.summary, href: '#/lesson/' + next.id });
    }
    quick.push({ type: 'course', title: '课程地图', context: '全部 ' + TOTAL_COURSES + ' 门课程与 ' + TOTAL_LESSONS + ' 篇讲义', snippet: '按阶段浏览课程、先修关系与学习目标。', href: '#/path' });
    quick.push({ type: 'course', title: '学习指南', context: '学习节奏、覆盖边界与数据说明', snippet: '怎样使用这套路线，以及如何判断自己真的学会了。', href: '#/guide' });
    searchItems = quick;
    return (
      '<div class="search-quick">' +
        '<p class="search-group-title">快捷入口</p>' +
        quick.map(function (item, index) {
          var label = item.type === 'lesson' ? '讲义' : '页面';
          return (
            '<a class="search-result" href="' + item.href + '" data-search-index="' + index + '">' +
              '<span class="search-result-type search-type-' + (item.type === 'lesson' ? 'lesson' : 'page') + '">' + label + '</span>' +
              '<span class="search-result-main"><strong>' + escapeHtml(item.title) + '</strong><span class="search-result-context">' + escapeHtml(item.context) + '</span><span class="search-result-snippet">' + escapeHtml(item.snippet) + '</span></span>' +
              '<span class="search-result-arrow" aria-hidden="true">' + icon('arrowRight', 16) + '</span>' +
            '</a>'
          );
        }).join('') +
        '<p class="search-tip">输入关键词，例如 “极限”“群论”“概率”“Galois”“紧致性”。</p>' +
      '</div>'
    );
  }

  function updateSearchActive() {
    var links = Array.from(searchResultsEl.querySelectorAll('.search-result'));
    links.forEach(function (link, index) {
      link.classList.toggle('is-active', index === searchActiveIndex);
    });
  }

  function renderSearch(query) {
    buildSearchIndex();
    searchLastQuery = query;
    var trimmed = query.trim();
    searchActiveIndex = 0;
    if (!trimmed) {
      searchResultsEl.innerHTML = renderQuickLinks();
      updateSearchActive();
      return;
    }
    var terms = trimmed.toLowerCase().split(/\s+/).filter(Boolean);
    var scored = [];
    searchIndex.forEach(function (entry) {
      for (var i = 0; i < terms.length; i += 1) {
        if (entry.searchText.indexOf(terms[i]) === -1) return;
      }
      var score = 0;
      for (var j = 0; j < terms.length; j += 1) {
        if (entry.title.toLowerCase().indexOf(terms[j]) !== -1) score += 8;
        else if (entry.context.toLowerCase().indexOf(terms[j]) !== -1) score += 3;
        else score += 1;
      }
      if (entry.type === 'lesson') score += 0.5;
      scored.push({ entry: entry, score: score });
    });
    scored.sort(function (a, b) { return b.score - a.score || a.entry.title.localeCompare(b.entry.title, 'zh-CN'); });
    var courses = scored.filter(function (item) { return item.entry.type === 'course'; }).slice(0, 4).map(function (item) { return item.entry; });
    var lessons = scored.filter(function (item) { return item.entry.type === 'lesson'; }).slice(0, 8).map(function (item) { return item.entry; });
    searchItems = courses.concat(lessons);

    if (searchItems.length === 0) {
      searchResultsEl.innerHTML =
        '<div class="search-empty">' +
          '<span class="search-empty-icon">' + icon('search', 26) + '</span>' +
          '<h2>没有找到匹配的内容</h2>' +
          '<p>试试更短的关键词，例如 “极限”“群”“概率”“拓扑”“Galois”，或检查是否有错别字。</p>' +
        '</div>';
      return;
    }
    searchResultsEl.innerHTML = renderSearchGroup('课程', courses) + renderSearchGroup('讲义', lessons);
    updateSearchActive();
  }

  function openSearch() {
    if (!searchDialog) return;
    closeSidebar(false);
    if (searchDialog.open) return;
    searchInput.value = '';
    searchResultsEl.innerHTML = '';
    if (typeof searchDialog.showModal === 'function') searchDialog.showModal();
    else searchDialog.setAttribute('open', '');
    renderSearch('');
    window.setTimeout(function () { searchInput.focus(); }, 20);
  }

  function closeSearch() {
    if (!searchDialog) return;
    if (searchDialog.open && typeof searchDialog.close === 'function') searchDialog.close();
    else searchDialog.removeAttribute('open');
  }

  function openSearchResult() {
    var item = searchItems[searchActiveIndex];
    if (!item) return;
    closeSearch();
    navigate(item.href);
  }

  function bindSearch() {
    if (!searchDialog) return;
    searchBtn.addEventListener('click', openSearch);
    if (footerSearchBtn) footerSearchBtn.addEventListener('click', openSearch);
    searchClose.addEventListener('click', closeSearch);
    searchInput.addEventListener('input', function () { renderSearch(searchInput.value); });
    searchDialog.addEventListener('click', function (event) {
      if (event.target === searchDialog) closeSearch();
    });
    searchDialog.addEventListener('close', function () {
      if (lastRenderedView) {
        // 返回焦点由原生 dialog 处理；这里不需要额外动作。
      }
    });
    searchResultsEl.addEventListener('click', function (event) {
      var link = event.target.closest('a.search-result');
      if (link) closeSearch();
    });
    searchResultsEl.addEventListener('mousemove', function (event) {
      var link = event.target.closest('a.search-result');
      if (!link) return;
      var index = Number(link.dataset.searchIndex);
      if (!Number.isNaN(index) && index !== searchActiveIndex) {
        searchActiveIndex = index;
        updateSearchActive();
      }
    });
    searchInput.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (searchItems.length) {
          searchActiveIndex = (searchActiveIndex + 1) % searchItems.length;
          updateSearchActive();
          var active = searchResultsEl.querySelector('.search-result.is-active');
          if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
        }
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (searchItems.length) {
          searchActiveIndex = (searchActiveIndex - 1 + searchItems.length) % searchItems.length;
          updateSearchActive();
          var activeUp = searchResultsEl.querySelector('.search-result.is-active');
          if (activeUp && activeUp.scrollIntoView) activeUp.scrollIntoView({ block: 'nearest' });
        }
      } else if (event.key === 'Enter') {
        event.preventDefault();
        openSearchResult();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 事件绑定与初始化
  // ---------------------------------------------------------------------------
  function bindGlobalEvents() {
    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        if (sidebarOpen) closeSidebar();
        else openSidebar();
      });
    }
    if (sidebarOverlay) sidebarOverlay.addEventListener('click', function () { closeSidebar(); });

    sidebarInner.addEventListener('click', function (event) {
      if (event.target.closest('#sidebarClose')) {
        closeSidebar();
        return;
      }
      if (event.target.closest('a')) {
        closeSidebar(false);
      }
    });

    document.addEventListener('click', function (event) {
      var link = event.target.closest('a[href^="#"]');
      if (!link) return;
      var href = link.getAttribute('href');
      if (!href || href === '#' || href.indexOf('#/') === 0) return;
      var id = href.slice(1);
      try { id = decodeURIComponent(id); } catch (error) { /* 保留原始 id */ }
      var target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      var details = link.closest('details');
      if (details && details.classList.contains('toc-mobile')) details.open = false;
      target.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
      if (typeof target.focus === 'function') {
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });

    document.addEventListener('keydown', function (event) {
      var target = event.target;
      var typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
      if ((event.key === 'k' || event.key === 'K') && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        openSearch();
        return;
      }
      if (event.key === '/' && !typing && !searchDialog.open && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        openSearch();
        return;
      }
      if (event.key === 'Escape') {
        if (searchDialog && searchDialog.open) {
          event.preventDefault();
          closeSearch();
          return;
        }
        if (sidebarOpen) closeSidebar();
      }
    });

    window.addEventListener('resize', function () {
      if (sidebarOpen && window.innerWidth >= 1080) closeSidebar(false);
    }, { passive: true });

    window.addEventListener('hashchange', renderRoute);
  }

  function renderRoute() {
    cleanupView();
    closeSidebar(false);
    if (searchDialog && searchDialog.open) closeSearch();
    var route = parseRoute();
    currentRoute = route;
    var result;
    if (route.view === 'home') {
      result = { html: renderHome(), bind: null, title: '拾级 · 数学自修 — 从数数到证明' };
    } else if (route.view === 'path') {
      result = { html: renderPath(route), bind: null, title: '课程地图 · 拾级' };
    } else if (route.view === 'course') {
      result = renderCourse(route);
    } else if (route.view === 'lesson') {
      result = renderLesson(route);
    } else if (route.view === 'guide') {
      result = { html: renderGuide(), bind: bindGuide, title: '学习指南 · 拾级' };
    } else {
      result = { html: renderNotFound(), bind: null, title: '未找到页面 · 拾级' };
    }
    lastRenderedView = route.view;
    viewEl.innerHTML = result.html;
    document.title = result.title;
    if (typeof result.bind === 'function') result.bind();
    renderBreadcrumbs(route);
    updateSidebarActive(route);
    updateProgressUI();

    if (route.view === 'path' && stageById.has(route.query.get('stage'))) {
      var stageId = route.query.get('stage');
      window.scrollTo(0, 0);
      window.requestAnimationFrame(function () {
        var target = document.getElementById('stage-' + stageId);
        if (target) {
          var rootStyle = document.documentElement.style;
          var previousBehavior = rootStyle.scrollBehavior;
          rootStyle.scrollBehavior = 'auto';
          target.scrollIntoView({ behavior: 'auto', block: 'start' });
          rootStyle.scrollBehavior = previousBehavior;
        }
      });
    } else {
      window.scrollTo(0, 0);
    }
  }

  function init() {
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    renderSidebar();
    bindGlobalEvents();
    buildSearchIndex();
    bindSearch();
    if (!window.location.hash) {
      try { window.history.replaceState(null, '', window.location.href.split('#')[0] + '#/'); } catch (error) { window.location.hash = '#/'; }
    }
    renderRoute();
  }

  init();
})();
