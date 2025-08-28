<template>
  <div class="app-layout">
    <Splitpanes class="main-content" horizontal>
      <Pane size="70">
        <Splitpanes class="inner-panes">
          <Pane min-size="15" size="20">
            <PanelLeft />
          </Pane>
          <Pane min-size="30" size="60">
            <PanelCenter />
          </Pane>
          <Pane min-size="15" size="20">
            <PanelRight />
          </Pane>
        </Splitpanes>
      </Pane>
      <Pane size="30">
        <div class="timeline-area">
          <TimelineIndex />
        </div>
      </Pane>
    </Splitpanes>
  </div>
</template>

<script setup>
// Importa los componentes necesarios
import PanelLeft from '~/components/Panel/Left.vue';
import PanelCenter from '~/components/Panel/Center.vue';
import PanelRight from '~/components/Panel/Right.vue';
import TimelineIndex from '~/components/Timeline/index.vue';
</script>

<style>
/* Estilos globales para splitpanes */
.splitpanes__pane {
  background-color: #2d2d2d !important; /* Fondo para los paneles */
}

.splitpanes__splitter {
  background-color: #1e1e1e !important;
  border-left: 1px solid #444 !important;
  border-right: 1px solid #444 !important;
  box-sizing: border-box;
}

.splitpanes--horizontal > .splitpanes__splitter {
  border-top: 1px solid #444 !important;
  border-bottom: 1px solid #444 !important;
  height: 8px !important;
}

.app-layout {
  height: 100vh;
  width: 100vw;
  background-color: #212121;
}

.main-content {
  padding: 8px;
}

.inner-panes.splitpanes--vertical > .splitpanes__splitter {
  width: 8px !important;
}

.timeline-area {
  height: 100%;
  overflow: hidden;
}
</style>