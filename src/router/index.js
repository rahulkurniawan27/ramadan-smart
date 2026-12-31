import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import QuranView from "../views/QuranView.vue";
import JournalView from "../views/JournalView.vue";
import HistoryView from "../views/HistoryView.vue";
import MenuView from "../views/MenuView.vue";
import MosqueView from "../views/MosqueView.vue";
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "home", component: HomeView },
    { path: "/quran", name: "quran", component: QuranView },
    { path: "/journal", name: "journal", component: JournalView },
    { path: "/history", name: "history", component: HistoryView },
    { path: "/menu", name: "menu", component: MenuView },
    { path: "/mosque", name: "mosque", component: MosqueView },
    { path: "/:pathMatch(.*)*", redirect: "/" }
  ],
  scrollBehavior() { return { top: 0 }; }
});
router.afterEach(() => { requestAnimationFrame(() => { const main = document.getElementById("main-scroll"); if (main) main.scrollTo({ top: 0, behavior: "instant" }); }); });
export default router;
