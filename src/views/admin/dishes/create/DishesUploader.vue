<template>
  <div class="rounded-lg border border-default-200 p-6">
    <div class="mb-4 flex h-96 flex-col items-center justify-center rounded-lg border border-default-200 p-6">
      <FilePond
          className="h-28 w-28 md:h-56 md:w-56 lg:h-64 lg:w-64"
          labelIdle='<div class="lg:mt-44 md:mt-36 mt-9">Upload Image</div>'
          :imagePreviewHeight="250"
          imageCropAspectRatio="1:1"
          styleButtonRemoveItemPosition="center bottom"
      />
    </div>
    <h4 class="mb-4 text-base font-medium text-default-800">Additional Images</h4>
    <div class="grid grid-cols-2 gap-6">
      <div class="flex h-40 flex-col items-center justify-center rounded-lg border border-default-200 p-6">
        <FilePond
            className="h-24 w-24 p-0"
            labelIdle='<div class="lg:mt-4 md:mt-5 sm:mt-6 mt-7">Upload Image</div>'
            imageCropAspectRatio="1:1"
            styleButtonRemoveItemPosition="center bottom"
        />
      </div>
      <div class="flex h-40 flex-col items-center justify-center rounded-lg border border-dashed border-default-200"/>
    </div>
  </div>
</template>

<script lang="ts" setup>
import vueFilePond from "vue-filepond";

import FilePondPluginFileValidateType from "filepond-plugin-file-validate-type";
import FilePondPluginImagePreview from "filepond-plugin-image-preview";

import "filepond/dist/filepond.min.css";
import "filepond-plugin-image-preview/dist/filepond-plugin-image-preview.min.css";

const FilePond = vueFilePond(
    FilePondPluginFileValidateType,
    FilePondPluginImagePreview
);
</script>

