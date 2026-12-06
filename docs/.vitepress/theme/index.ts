import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import './custom.css'
import RankingTable from './components/RankingTable.vue'
import BrandCard from './components/BrandCard.vue'
import BrandDetailHeader from './components/BrandDetailHeader.vue'
import CompareTool from './components/CompareTool.vue'
import BudgetCalculator from './components/BudgetCalculator.vue'
import ClientMatrix from './components/ClientMatrix.vue'
import PagefindSearch from './components/PagefindSearch.vue'
import FaqAccordion from './components/FaqAccordion.vue'
import SiteFooter from './components/SiteFooter.vue'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-bottom': () => h(SiteFooter)
    })
  },
  enhanceApp({ app }) {
    app.component('RankingTable', RankingTable)
    app.component('BrandCard', BrandCard)
    app.component('BrandDetailHeader', BrandDetailHeader)
    app.component('CompareTool', CompareTool)
    app.component('BudgetCalculator', BudgetCalculator)
    app.component('ClientMatrix', ClientMatrix)
    app.component('PagefindSearch', PagefindSearch)
    app.component('FaqAccordion', FaqAccordion)
    app.component('SiteFooter', SiteFooter)
  }
}
