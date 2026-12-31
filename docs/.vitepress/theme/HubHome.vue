<script setup lang="ts">
import { topics, tools, skills, workflows, collections, legacy, href, kinds, topicFor } from '../hub/model.mjs'
const legacyLinks = legacy.map(r => ({ ...r, path: new URL(r.url).pathname }))
const featured = [tools[0],tools[2],tools[4],tools[10],tools[12],tools[14]]
</script>
<template>
  <div class="hub-root">
    <div class="hub-page">
      <section class="hub-hero">
        <div class="hub-hero-copy">
          <div class="hub-kicker">AI 资源与实践入口</div>
          <h1>发现 AI 能做什么，<br>找到真正用得上的资源</h1>
          <p>从任务出发，浏览工具、教程、技能和工作流。先找到入口，再查看适用场景与使用边界。</p>
          <form class="hub-search-form" action="/search/" method="get">
            <label class="hub-sr" for="hub-hero-q">搜索 AI 资源</label>
            <input id="hub-hero-q" name="q" placeholder="搜索工具、教程或任务，例如：会议纪要" required>
            <button class="hub-button">搜索</button>
          </form>
          <div class="hub-quick"><span>试着找</span>
            <a href="/search/?q=会议">会议纪要</a><a href="/search/?q=图像">图像设计</a><a href="/search/?q=Skill">Agent Skills</a>
          </div>
        </div>
        <div class="hub-orbit" aria-hidden="true"><span>AI</span><i>工具</i><i>教程</i><i>技能</i><i>工作流</i></div>
      </section>
      <section class="hub-section">
        <div class="hub-section-head"><div><h2>按领域探索</h2><p>从你的任务出发，跨资源类型查找。</p></div><a href="/topics/">全部领域 →</a></div>
        <div class="hub-cards hub-topics">
          <a v-for="t in topics" :key="t.id" class="hub-card" :href="'/topics/'+t.id+'/'">
            <span class="hub-glyph">{{ t.icon }}</span><strong>{{ t.name }}</strong><span>{{ t.desc }}</span>
          </a>
        </div>
      </section>
      <section class="hub-section">
        <div class="hub-section-head"><div><h2>精选资源</h2><p>查看工具用途、适用场景及需要注意的边界。</p></div><a href="/resources/">工具资源库 →</a></div>
        <div class="hub-cards">
          <a v-for="r in featured" :key="r.id" class="hub-card" :href="href(r)">
            <span class="hub-tag">{{ kinds[r.kind] }} · {{ topicFor(r.topic)?.name }}</span><strong>{{ r.title }}</strong><span>{{ r.desc }}</span><b>查看详情 →</b>
          </a>
        </div>
      </section>
      <section class="hub-section">
        <div class="hub-section-head"><div><h2>从一个任务开始</h2><p>使用示例输入、步骤和验收清单。</p></div><a href="/workflows/">全部工作流 →</a></div>
        <div class="hub-cards">
          <a v-for="r in [workflows[0],workflows[2],workflows[6]]" :key="r.id" class="hub-card" :href="href(r)">
            <span class="hub-tag">工作流 · {{ topicFor(r.topic)?.name }}</span><strong>{{ r.title }}</strong><span>{{ r.desc }}</span><b>查看详情 →</b>
          </a>
        </div>
      </section>
      <section class="hub-section">
        <div class="hub-section-head"><div><h2>技能与教程</h2><p>先理解能力，再决定是否安装或复用。</p></div><a href="/skills/">浏览 Skills →</a></div>
        <div class="hub-cards">
          <a v-for="r in skills.slice(0,3)" :key="r.id" class="hub-card" :href="href(r)">
            <span class="hub-tag">技能</span><strong>{{ r.title }}</strong><span>{{ r.desc }}</span><b>查看详情 →</b>
          </a>
        </div>
        <p class="hub-more"><a href="/guides/">全部教程与实践指南 →</a></p>
      </section>
      <section class="hub-section">
        <div class="hub-section-head"><div><h2>组合专题</h2><p>跨工具、教程和工作流，发现一项任务的完整路径。</p></div><a href="/collections/">全部专题 →</a></div>
        <div class="hub-cards">
          <a v-for="r in collections" :key="r.id" class="hub-card" :href="href(r)">
            <span class="hub-tag">组合专题</span><strong>{{ r.title }}</strong><span>{{ r.desc }}</span><b>查看详情 →</b>
          </a>
        </div>
      </section>
      <section class="hub-section">
        <div class="hub-section-head"><div><h2>原站精选入口</h2><p>保留原有工作台教程与皮肤工坊地址。</p></div><a href="/workbenches/">工作台导览 →</a></div>
        <div class="hub-cards">
          <a v-for="r in legacyLinks" :key="r.url" class="hub-card"  :href="r.path">
            <span class="hub-tag">原站教程</span><strong>{{ r.title }}</strong><span>{{ r.desc }}</span><b>查看教程 →</b>
          </a>
        </div>
      </section>
      <p class="hub-more">独立整理的 AI 资源与实践指南，非任何产品的官方站点。<a href="/about">关于与来源说明</a></p>
    </div>
  </div>
</template>
