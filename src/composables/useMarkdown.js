import {computed} from "vue";
import MarkdownIt from "markdown-it";

const md = new MarkdownIt({
    html: true,
    linkify: true,
    typographer: true,
});

export function useMarkdown(rawMarkdown) {
    return computed(() => {
        if (!rawMarkdown.value) return ""
        return md.render(rawMarkdown.value);
    })
}
