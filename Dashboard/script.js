$(function () {
  
  $('.table-scroll').on('scroll', function () {
    const scroll = $(this).scrollTop();
    if (scroll > 0)
      $(this)
        .find('thead th')
        .css({ position: 'sticky', top: 0, background: '#fff', zIndex: 2 });
    else $(this).find('thead th').css({ position: 'static' });
  });

  
  const issues = [
    {
      code: '0001',
      title: 'CMS landing page issue',
      createdBy: 'Shanmugha',
      assignedTo: 'Senthil',
      status: 'Assigned',
      priority: 'High',
      date: '11-Sep-2025',
    },
    {
      code: '0002',
      title: 'Ecommerce product page',
      createdBy: 'Reema',
      assignedTo: 'Ravi',
      status: 'Fixed',
      priority: 'High',
      date: '08-Aug-2025',
    },
  ];

  const tbody = $('#issues-body');
  issues.forEach((i) => {
    tbody.append(`
      <tr>
        <td><input class="form-check-input" type="checkbox"/></td>
        <td class="issue-code">${i.code}</td>
        <td class="title-col">${i.title}</td>
        <td>${i.createdBy}</td>
        <td>${i.assignedTo}</td>
        <td><span class="pill assigned">${i.status}</span></td>
        <td><span class="badge priority high">${i.priority}</span></td>
        <td>${i.date}</td>
      </tr>
    `);
  });

 
  const sidebar = $('.sidebar');
  const overlay = $('.sidebar-overlay');
  const mainContent = $('.main-content');

  $('#filterBtn').on('click', function () {
    const isVisible = sidebar.hasClass('show');

    if (isVisible) {
      sidebar.removeClass('show');
      overlay.removeClass('active');
      mainContent.removeClass('sidebar-active');
    } else {
      sidebar.addClass('show');
      overlay.addClass('active');
      mainContent.addClass('sidebar-active');
    }
  });

  overlay.on('click', function () {
    sidebar.removeClass('show');
    overlay.removeClass('active');
    mainContent.removeClass('sidebar-active');
  });

  
  let isResizing = false;
  let lastDownX = 0;

  $('.resize-handle').on('mousedown', function (e) {
    if ($(window).width() < 992) return; 
    isResizing = true;
    lastDownX = e.clientX;
    e.preventDefault();
  });

  $(document)
    .on('mousemove', function (e) {
      if (!isResizing) return;
      const offsetRight = document.body.clientWidth - e.clientX;
      const newWidth = Math.min(Math.max(offsetRight, 250), 600);
      $('.sidebar').css('width', newWidth + 'px');
      $('.main-content.sidebar-active .table-container').css(
        'width',
        `calc(100% - ${newWidth}px)`
      );
    })
    .on('mouseup', function () {
      isResizing = false;
    });
});
