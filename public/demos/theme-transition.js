const demo = document.querySelector('[data-theme-demo]');

if (demo) {
  const button = demo.querySelector('button');

  if (button) {
    const applyTheme = (theme) => {
      demo.dataset.theme = theme;
      button.setAttribute('aria-pressed', String(theme === 'dark'));
    };

    const setRevealOrigin = () => {
      const demoRect = demo.getBoundingClientRect();
      const buttonRect = button.getBoundingClientRect();

      // 将按钮中心转换为演示区域内部的坐标。
      const x = buttonRect.left + buttonRect.width / 2 - demoRect.left;
      const y = buttonRect.top + buttonRect.height / 2 - demoRect.top;

      // 计算覆盖演示区域四个角所需的最大圆形半径。
      const radius = Math.ceil(
        Math.max(
          Math.hypot(x, y),
          Math.hypot(demoRect.width - x, y),
          Math.hypot(x, demoRect.height - y),
          Math.hypot(demoRect.width - x, demoRect.height - y),
        ),
      );

      const root = document.documentElement;
      root.style.setProperty('--theme-reveal-x', `${x}px`);
      root.style.setProperty('--theme-reveal-y', `${y}px`);
      root.style.setProperty('--theme-reveal-radius', `${radius}px`);
    };

    button.addEventListener('click', () => {
      const nextTheme = demo.dataset.theme === 'dark' ? 'light' : 'dark';

      setRevealOrigin();

      // 支持 View Transitions API 时播放圆形扩散；
      // 不支持时仍然可以正常切换主题。
      if (typeof document.startViewTransition === 'function') {
        document.startViewTransition(() => {
          applyTheme(nextTheme);
        });
      } else {
        applyTheme(nextTheme);
      }
    });
  }
}
