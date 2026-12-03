<script setup>
import { timeline } from '../data/profile.js'
</script>

<template>
  <section id="journey" class="section alt">
    <div class="container">
      <h2 class="section-title"><span>04</span>성장 과정</h2>
      <p class="section-lead">
        SSAFY에서 거의 매주 프로젝트를 진행하며 Python 기초부터 웹, 백엔드, LLM, RAG·에이전트까지 단계적으로 쌓았습니다.
      </p>
      <ol class="timeline">
        <li v-for="t in timeline" :key="t.no">
          <span class="t-no">{{ t.no }}</span>
          <div class="t-body">
            <strong>{{ t.title }}</strong>
            <span class="muted">{{ t.stack }}</span>
          </div>
          <span class="t-date">{{ t.date }}</span>
        </li>
        <li class="highlight">
          <span class="t-no">AI</span>
          <div class="t-body">
            <strong>AI 코어 프로젝트: AstroKnow(RAG) → PLANICORN(에이전트)</strong>
            <span class="muted">LangChain, LangGraph, ChromaDB, Tool Calling</span>
          </div>
          <span class="t-date">10 ~ 11월</span>
        </li>
      </ol>
    </div>
  </section>
</template>
