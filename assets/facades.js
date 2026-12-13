/* واجهات العمارات للعرض التفاعلي
   كل واجهة: صورة + قائمة الشقق عليها {code, x, y, w, h} بالنسبة المئوية من الصورة.
   الوحدة يحفظ واجهته من لوحة التحكم في p.facade، ولو مفيش يُستخدم المثال render1 للتجربة. */
const FACADES = {
  render1: (() => {
    const floors = { 3: [17.5, 35], 2: [35.2, 54.6], 1: [54.8, 71] }, cols = { 1: [20.2, 49.6], 2: [49.6, 78.4] };
    const units = [];
    for (const f of [3, 2, 1]) for (const pos of [1, 2]) units.push({ code: `${f}0${pos}`, x: cols[pos][0], y: floors[f][0], w: cols[pos][1] - cols[pos][0], h: floors[f][1] - floors[f][0] });
    return { img: "assets/img/facade-render.jpg", w: 1576, h: 1736, units, ground: [73, 95.5] };
  })()
};
function facadeFor(p) {
  if (p?.facadeOn === false) return null;
  if (p?.facade?.img && p.facade.units?.length) return p.facade;
  return (typeof FACADES !== "undefined" && FACADES[p?.facadeId || "render1"]) || null;
}
