// 출력 URL을 /components/<slug>/로 명시 (폴더 구조가 바뀌어도 공개 URL이 유지되도록)
// 현재는 폴더명이 이미 components라 11ty 기본 출력과 같음
module.exports = {
  permalink: (data) => `/components/${data.page.fileSlug}/index.html`,
};
