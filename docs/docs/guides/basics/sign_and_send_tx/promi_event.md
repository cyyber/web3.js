---
sidebar_position: 3
sidebar_label: 'Web3PromiEvent'
---

# PromiEvent

You can use Web3PromiEvent when you send transaction via `web3.qrl.sendTransaction`, `web3.qrl.sendSignedTransaction`, `contractDeployed.methods['methodName'](...methodParams).send` functions

```ts
web3.qrl.sendTransaction({...})
    .on('sending', (sending) => {
        // Sending example
        // 0x02f86d82053903849502f900849a9a0d16830186a0947ab80aeb6bb488b7f6c41c58e83ef248eb39c8828080c080a0b0fce643a6ca3077ee6b83590b1798d00edef99e2c65c1837daab88d46860887a07ca449a31b2430dbf21310b8c4491386762ade23e48c7cd0b70d315576374c7c
    })
    .on('sent', (sent) => {
        // Sent example
        // 0x02f86d82053903849502f900849a9a0d16830186a0947ab80aeb6bb488b7f6c41c58e83ef248eb39c8828080c080a0b0fce643a6ca3077ee6b83590b1798d00edef99e2c65c1837daab88d46860887a07ca449a31b2430dbf21310b8c4491386762ade23e48c7cd0b70d315576374c7c
    })
    .on('transactionHash', (transactionHash) => {
        // Transaction hash example
        // 0x35c8963d295aab721057d57cc4747f3c87f836728fb26b0a5ba7d519971b33ae3b9ec0c12a113299b34cdd9407685bed2cc9ba6d7e35ffe64b7475a53b053e43
    })
    .on('confirmation', (confirmation) => {
        // Confirmation example
        // {
        //     confirmations: 1n,
        //         receipt: {
        //          blockHash: '0x3c2259dba733a5fbd9f4130c4b00ca1564f2a7c22dbee7dca27d0940ce58cc73d9297e680fa31c9343c3eaa7d074324a2233437918732fc9f121f610c60f5866',
        //               blockNumber: 22n,
        //               cumulativeGasUsed: 21000n,
        //               effectiveGasPrice: 2553565308n,
        //               from: 'Qe2597eb05cf9a87eb1309e86750c903ec38e527e',
        //               gasUsed: 21000n,
        //               logs: [],
        //               logsBloom: '0x00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
        //               status: 1n,
        //               to: 'Q7ab80aeb6bb488b7f6c41c58e83ef248eb39c882',
        //               transactionHash: '0x9e9d0e6930e90b512be8d737a62d7404fa89a88a05d31eabd1093cca03c846d75785fae77b7ea3a7109a0bc919e5d499a491dd572fba136528e29ac18585553b',
        //               transactionIndex: 0n,
        //               type: 2n
        //          },
        //     latestBlockHash: '0x3c2259dba733a5fbd9f4130c4b00ca1564f2a7c22dbee7dca27d0940ce58cc73d9297e680fa31c9343c3eaa7d074324a2233437918732fc9f121f610c60f5866'
        // }

    })
    .on('receipt', (receipt) => {
        // Receipt example
        // {
        //     blockHash: '0x0c7b4900d21e7e11d69b0f753961c99747cbb339142fab575308f0b06fc76103f10e8874383d1cfab9251ea4495f1033bcbce4922e4c822da8207c7f0e263c41',
        //     blockNumber: 23n,
        //     cumulativeGasUsed: 21000n,
        //     effectiveGasPrice: 2546893579n,
        //     from: 'Qe2597eb05cf9a87eb1309e86750c903ec38e527e',
        //     gasUsed: 21000n,
        //     logs: [],
        //     logsBloom: '0x00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000',
        //     status: 1n,
        //     to: 'Q7ab80aeb6bb488b7f6c41c58e83ef248eb39c882',
        //     transactionHash: '0x1f9b58564b2cbe152a1b1d791bedaa1995e5d6c74e6a632731e3051e30f87d3f8bd16e387619745969eafab4acccf464c5fbcc65cc0f29119a6bc90948212551',
        //     transactionIndex: 0n,
        //     type: 2n
        // }

    })
    .on('error', (error) => {
        // Error example
        // InvalidResponseError: Returned error: exceeds block gas limit
        // at Web3RequestManager._processJsonRpcResponse (.../web3_request_manager.js:193:23)
        // at Web3RequestManager.<anonymous> (.../web3_request_manager.js:112:29)
        // at Generator.next (<anonymous>)
        // at fulfilled (.../web3_request_manager.js:5:58)
        // at processTicksAndRejections (node:internal/process/task_queues:96:5) {
        //             innerError: { code: -32000, message: 'exceeds block gas limit' },
        //             code: 101,
        //             data: undefined,
        //             request: {
        //             jsonrpc: '2.0',
        //             id: 'ea1f8fb4-fe86-4492-9d89-c6e31bf1c036',
        //             method: 'qrl_sendRawTransaction',
        //             params: [
        //             '0x02f86e82053903849502f900849a9a0d168405f7c1f0947ab80aeb6bb488b7f6c41c58e83ef248eb39c8828080c001a0ddd93f5ce9a6a0de130dc660e65d2cdf8784148b8c91b83635b8458e96a767a3a028c48b048bf041e530ded63a0d2198855043f782ef0aa47391a2afa9c50a5ff1'
        //             ]
        // }
    });


```

List of references:

-   [Web3PromiEvent](/api/@theqrl/web3-core/classes/Web3PromiEvent)
