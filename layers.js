var wms_layers = [];

var lyr_result_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'result<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/result_0.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [2773121.760741, 7827397.737588, 2773649.883215, 7827959.594232]
        })
    });

lyr_result_0.setVisible(true);
var layersList = [lyr_result_0];
