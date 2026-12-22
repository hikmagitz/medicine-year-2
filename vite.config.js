import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // relative addresses, so the site works in any folder (GitHub Pages serves it from /medicine-year-2/)
  build: {
    chunkSizeWarningLimit: 1100, // the year 1 lessons are one large text file
    rolldownOptions: {
      output: {
        // Lessons and drawings get their own files: after a change, visitors only download the part that changed.
        codeSplitting: {
          groups: [
            { name: 'firebase', test: /node_modules[\\/](@firebase|firebase)[\\/]/, priority: 3 }, // accounts, loaded only when they are turned on
            { name: 'fr', test: /src[\\/]content[\\/]fr[\\/]/, priority: 2 }, // the French lessons, loaded only in French
            { name: 'year1', test: /src[\\/]content[\\/]year1[\\/]/ },
            { name: 'year2', test: /src[\\/]content[\\/][^\\/]+[\\/]/ },
            { name: 'drawings', test: /src[\\/]drawings[\\/]/ },
          ],
        },
      },
    },
  },
});
