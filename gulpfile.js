const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const sourcemaps = require('gulp-sourcemaps');
const autoprefixer = require('gulp-autoprefixer');
const cleanCSS = require('gulp-clean-css');
const rename = require('gulp-rename');
const browserSync = require('browser-sync').create();

// Paths
const paths = {
  scss: {
    src: 'scss/**/*.scss',
    dest: 'css/'
  },
  js: {
    src: 'js/src/**/*.js',
    dest: 'js/'
  }
};

// Compile SCSS
function compileSCSS() {
  return gulp.src(paths.scss.src)
    .pipe(sourcemaps.init())
    .pipe(sass({
      outputStyle: 'expanded',
      includePaths: ['node_modules']
    }).on('error', sass.logError))
    .pipe(autoprefixer({
      cascade: false
    }))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.scss.dest))
    .pipe(browserSync.stream());
}

// Minify CSS
function minifyCSS() {
  return gulp.src('css/**/*.css')
    .pipe(cleanCSS({compatibility: 'ie8'}))
    .pipe(rename({suffix: '.min'}))
    .pipe(gulp.dest('css/'));
}

// Watch files
function watchFiles() {
  gulp.watch(paths.scss.src, compileSCSS);
  gulp.watch(paths.js.src, gulp.series('js'));
}

// Define complex tasks
const build = gulp.series(compileSCSS, minifyCSS);
const watch = gulp.parallel(watchFiles);

// Export tasks
exports.scss = compileSCSS;
exports.css = minifyCSS;
exports.build = build;
exports.watch = watch;
exports.default = build;