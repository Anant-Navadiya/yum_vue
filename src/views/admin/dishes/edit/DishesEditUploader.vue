<template>
  <div class="p-6 rounded-lg border border-default-200">
    <div class="h-96 p-6 flex flex-col items-center justify-center rounded-lg border border-default-200 mb-4">
      <div class="hidden">
        <div class="mb-4">
          <ImageIcon class="w-10 h-10 stroke-primary fill-primary/10"/>
        </div>
        <h5 class="text-base text-primary font-medium text-center">
          <UploadCloudIcon class="inline-flex ms-2"/>
          Upload Image
        </h5>
        <p class="text-sm text-default-600 mb-2">Upload a cover image for your product.</p>
        <p class="text-sm text-default-600">
          File Format
          <span class="text-default-800">jpeg, png</span>
          Recommend Size
          <span class="text-default-800">600x600 (1:1)</span>
        </p>
      </div>

      <img :src="burritoBowlImg" alt="">
    </div>

    <h4 class="text-base font-medium text-default-800 mb-4">Additional Images</h4>
    <div class="grid grid-cols-2 gap-6">
      <div class="h-40 p-6 flex flex-col items-center justify-center rounded-lg border border-default-200">
        <FilePond
            class="h-24 w-24 p-0"
            labelIdle='<div class="lg:mt-4 md:mt-5 sm:mt-6 mt-7">Upload Image</div>'
            imageCropAspectRatio="1:1"
            styleButtonRemoveItemPosition="center bottom"
        />
      </div>

      <div
          class="h-40 flex flex-col items-center justify-center rounded-lg border border-dashed border-default-200"></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import vueFilePond from "vue-filepond";

import FilePondPluginFileValidateType from "filepond-plugin-file-validate-type";
import FilePondPluginImagePreview from "filepond-plugin-image-preview";

import "filepond/dist/filepond.min.css";
import "filepond-plugin-image-preview/dist/filepond-plugin-image-preview.min.css";

import {ImageIcon, UploadCloudIcon} from "lucide-vue-next";
import {burritoBowlImg} from "@/helpers/images"

const FilePond = vueFilePond(
    FilePondPluginFileValidateType,
    FilePondPluginImagePreview
);
</script>
