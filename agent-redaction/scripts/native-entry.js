// Plugins Capacitor bundlés par esbuild en www/native-entry.js (enregistrement et partage du .docx).
import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
window.__cap = { isNative: Capacitor.isNativePlatform(), Filesystem, Directory, Share };
