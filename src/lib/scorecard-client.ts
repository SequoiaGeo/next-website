import { initBotId } from 'botid/client/core'
initBotId({protect:[{path:'/api/scorecard',method:'POST',advancedOptions:{checkLevel:'basic'}}]})
