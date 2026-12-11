export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Something went wrong</title>
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px; box-sizing: border-box; font-family: system-ui, sans-serif; color: #202124; background: #f8f9fa; }
      main { max-width: 480px; padding: 32px; border: 1px solid #e5e7eb; border-radius: 16px; background: white; }
      h1 { margin-top: 0; font-size: 1.5rem; }
      p { line-height: 1.6; color: #5f6368; }
    </style>
  </head>
  <body>
    <main>
      <h1>Something went wrong</h1>
      <p>The page could not be loaded. Please try again in a moment.</p>
    </main>
  </body>
</html>`;
}
