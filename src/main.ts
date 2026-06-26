import { createCliRenderer, Box, Text, TextRenderable, InputRenderable, InputRenderableEvents, type KeyEvent, ConsolePosition } from "@opentui/core"
import { options, footerHeight } from './cli.ts'
import { getLLMResponse } from './llmBridge.ts'

console.log(`Starting CLI with footer height: ${footerHeight}`)

let handler: NodeJS.Timeout

const renderer = await createCliRenderer({
    screenMode: "split-footer",
    footerHeight: 6,
    exitOnCtrlC: true,
    externalOutputMode: "capture-stdout",
    clearOnShutdown: false,
    onDestroy: () => {
        if (handler) {
            clearInterval(handler)
        }
    },
    consoleOptions: {
        position: ConsolePosition.BOTTOM,
        sizePercent: 50,
        startInDebugMode: true,
        title: "Debug Console",
    }
})

const printOutput = (message: string) => {
        renderer.writeToScrollback((ctx) => {
        const root = new TextRenderable(ctx.renderContext, {
            id: "user-input",
            position: "absolute",
            left: 0,
            top: 0,
            width: ctx.width,
            height: 'auto',
            content: `You typed: ${message}`,
            fg: "#8BD5CA",
        })

        return {
            root,
            width: ctx.width,
            height: 1,
            startOnNewLine: true,
            trailingNewline: true,
        }
    })
}

const input = new InputRenderable(renderer, { placeholder: "Type here...", flexGrow: 1 })



renderer.root.add(
  Box(
    { width: "100%", height: "100%", flexDirection: "column", border: ['top', 'bottom']},
    input,
    Box(
      { width: "100%", height: footerHeight, border: ['top'], flexDirection: "column" },
      Text({ content: "Footer content here", fg: "#FF5733", flexGrow: 1 }),
      Text({ content: "Additional footer info", fg: "#33FF57", flexGrow: 1 })
    )
  )
)


// Handle keypress events
input.on(InputRenderableEvents.ENTER, (value:string) => {
    console.log(`Input changedddddd: ${value}`)
    input.value = ""
    
    // dispatching the user call to LLM...
    getLLMResponse(value).then((response) => printOutput(response ?? 'nothing...')).catch((err) => printOutput(`Error: ${err.message}`))
    
})


// main view config
input.focus()
// renderer.console.toggle()


// Simulate some output in the footer every second
let counter = 0
handler = setInterval(() => {
    // renderer.footerHeight = 20
    printOutput(`Counter: ${counter++}`)
}, 1000)