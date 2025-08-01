var wms_layers = [];


        var lyr_ESRISatellite_0 = new ol.layer.Tile({
            'title': 'ESRI Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_SA9_Pigtail_Fiber_1 = new ol.format.GeoJSON();
var features_SA9_Pigtail_Fiber_1 = format_SA9_Pigtail_Fiber_1.readFeatures(json_SA9_Pigtail_Fiber_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SA9_Pigtail_Fiber_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SA9_Pigtail_Fiber_1.addFeatures(features_SA9_Pigtail_Fiber_1);
var lyr_SA9_Pigtail_Fiber_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SA9_Pigtail_Fiber_1, 
                style: style_SA9_Pigtail_Fiber_1,
                popuplayertitle: 'SA9_Pigtail_Fiber',
                interactive: true,
                title: '<img src="styles/legend/SA9_Pigtail_Fiber_1.png" /> SA9_Pigtail_Fiber'
            });
var format_SA9_Duct_2 = new ol.format.GeoJSON();
var features_SA9_Duct_2 = format_SA9_Duct_2.readFeatures(json_SA9_Duct_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SA9_Duct_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SA9_Duct_2.addFeatures(features_SA9_Duct_2);
var lyr_SA9_Duct_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SA9_Duct_2, 
                style: style_SA9_Duct_2,
                popuplayertitle: 'SA9_Duct',
                interactive: true,
                title: '<img src="styles/legend/SA9_Duct_2.png" /> SA9_Duct'
            });
var format_SA9_Drop_Fiber_3 = new ol.format.GeoJSON();
var features_SA9_Drop_Fiber_3 = format_SA9_Drop_Fiber_3.readFeatures(json_SA9_Drop_Fiber_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SA9_Drop_Fiber_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SA9_Drop_Fiber_3.addFeatures(features_SA9_Drop_Fiber_3);
var lyr_SA9_Drop_Fiber_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SA9_Drop_Fiber_3, 
                style: style_SA9_Drop_Fiber_3,
                popuplayertitle: 'SA9_Drop_Fiber',
                interactive: true,
                title: '<img src="styles/legend/SA9_Drop_Fiber_3.png" /> SA9_Drop_Fiber'
            });
var format_SA9_Distribution_Fiber_4 = new ol.format.GeoJSON();
var features_SA9_Distribution_Fiber_4 = format_SA9_Distribution_Fiber_4.readFeatures(json_SA9_Distribution_Fiber_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SA9_Distribution_Fiber_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SA9_Distribution_Fiber_4.addFeatures(features_SA9_Distribution_Fiber_4);
var lyr_SA9_Distribution_Fiber_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SA9_Distribution_Fiber_4, 
                style: style_SA9_Distribution_Fiber_4,
                popuplayertitle: 'SA9_Distribution_Fiber',
                interactive: true,
                title: '<img src="styles/legend/SA9_Distribution_Fiber_4.png" /> SA9_Distribution_Fiber'
            });
var format_SA9_Splice_Closure_5 = new ol.format.GeoJSON();
var features_SA9_Splice_Closure_5 = format_SA9_Splice_Closure_5.readFeatures(json_SA9_Splice_Closure_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SA9_Splice_Closure_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SA9_Splice_Closure_5.addFeatures(features_SA9_Splice_Closure_5);
var lyr_SA9_Splice_Closure_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SA9_Splice_Closure_5, 
                style: style_SA9_Splice_Closure_5,
                popuplayertitle: 'SA9_Splice_Closure',
                interactive: true,
                title: '<img src="styles/legend/SA9_Splice_Closure_5.png" /> SA9_Splice_Closure'
            });
var format_SA9_Multiport_6 = new ol.format.GeoJSON();
var features_SA9_Multiport_6 = format_SA9_Multiport_6.readFeatures(json_SA9_Multiport_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SA9_Multiport_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SA9_Multiport_6.addFeatures(features_SA9_Multiport_6);
var lyr_SA9_Multiport_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SA9_Multiport_6, 
                style: style_SA9_Multiport_6,
                popuplayertitle: 'SA9_Multiport',
                interactive: true,
                title: '<img src="styles/legend/SA9_Multiport_6.png" /> SA9_Multiport'
            });
var format_SA9_Cabinet_7 = new ol.format.GeoJSON();
var features_SA9_Cabinet_7 = format_SA9_Cabinet_7.readFeatures(json_SA9_Cabinet_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SA9_Cabinet_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SA9_Cabinet_7.addFeatures(features_SA9_Cabinet_7);
var lyr_SA9_Cabinet_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SA9_Cabinet_7, 
                style: style_SA9_Cabinet_7,
                popuplayertitle: 'SA9_Cabinet',
                interactive: true,
                title: '<img src="styles/legend/SA9_Cabinet_7.png" /> SA9_Cabinet'
            });
var format_SA9_Address_8 = new ol.format.GeoJSON();
var features_SA9_Address_8 = format_SA9_Address_8.readFeatures(json_SA9_Address_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SA9_Address_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SA9_Address_8.addFeatures(features_SA9_Address_8);
var lyr_SA9_Address_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SA9_Address_8, 
                style: style_SA9_Address_8,
                popuplayertitle: 'SA9_Address',
                interactive: true,
                title: '<img src="styles/legend/SA9_Address_8.png" /> SA9_Address'
            });
var format_SA9_Handhole_9 = new ol.format.GeoJSON();
var features_SA9_Handhole_9 = format_SA9_Handhole_9.readFeatures(json_SA9_Handhole_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SA9_Handhole_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SA9_Handhole_9.addFeatures(features_SA9_Handhole_9);
var lyr_SA9_Handhole_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SA9_Handhole_9, 
                style: style_SA9_Handhole_9,
                popuplayertitle: 'SA9_Handhole',
                interactive: true,
    title: 'SA9_Handhole<br />\
    <img src="styles/legend/SA9_Handhole_9_0.png" /> BHF(10)R<br />\
    <img src="styles/legend/SA9_Handhole_9_1.png" /> BHF(12)R<br />\
    <img src="styles/legend/SA9_Handhole_9_2.png" /> BHF(17x30x24)<br />\
    <img src="styles/legend/SA9_Handhole_9_3.png" /> BHF(17x30x24)T<br />\
    <img src="styles/legend/SA9_Handhole_9_4.png" /> BHF(24x36x24)T<br />\
    <img src="styles/legend/SA9_Handhole_9_5.png" /> BHF(30x48x30)T<br />\
    <img src="styles/legend/SA9_Handhole_9_6.png" /> BHF(36x60x36)T-SL<br />\
    <img src="styles/legend/SA9_Handhole_9_7.png" /> <br />' });

lyr_ESRISatellite_0.setVisible(true);lyr_SA9_Pigtail_Fiber_1.setVisible(true);lyr_SA9_Duct_2.setVisible(true);lyr_SA9_Drop_Fiber_3.setVisible(true);lyr_SA9_Distribution_Fiber_4.setVisible(true);lyr_SA9_Splice_Closure_5.setVisible(true);lyr_SA9_Multiport_6.setVisible(true);lyr_SA9_Cabinet_7.setVisible(true);lyr_SA9_Address_8.setVisible(true);lyr_SA9_Handhole_9.setVisible(true);
var layersList = [lyr_ESRISatellite_0,lyr_SA9_Pigtail_Fiber_1,lyr_SA9_Duct_2,lyr_SA9_Drop_Fiber_3,lyr_SA9_Distribution_Fiber_4,lyr_SA9_Splice_Closure_5,lyr_SA9_Multiport_6,lyr_SA9_Cabinet_7,lyr_SA9_Address_8,lyr_SA9_Handhole_9];
lyr_SA9_Pigtail_Fiber_1.set('fieldAliases', {'v_plan': 'v_plan', 'Placement': 'Placement', 'Pigtail_Co': 'Pigtail_Co', 'Total_Leng': 'Total_Leng', 'ID': 'ID', 'Name': 'Name', 'GlobalID_2': 'GlobalID_2', 'CreationDa': 'CreationDa', 'Creator': 'Creator', 'EditDate': 'EditDate', 'Editor': 'Editor', 'Shape__Len': 'Shape__Len', });
lyr_SA9_Duct_2.set('fieldAliases', {'v_plan': 'v_plan', 'Material': 'Material', 'Color': 'Color', 'Nominal_Si': 'Nominal_Si', 'RUS_Codes': 'RUS_Codes', 'Total_Leng': 'Total_Leng', 'Name': 'Name', 'ID': 'ID', 'Owner': 'Owner', 'GlobalID_2': 'GlobalID_2', 'STATUS': 'STATUS', 'CreationDa': 'CreationDa', 'Creator': 'Creator', 'EditDate': 'EditDate', 'Editor': 'Editor', 'Shape__Len': 'Shape__Len', });
lyr_SA9_Drop_Fiber_3.set('fieldAliases', {'v_plan': 'v_plan', 'ID': 'ID', 'Name': 'Name', 'Fiber_Capa': 'Fiber_Capa', 'Placement': 'Placement', 'Total_Leng': 'Total_Leng', 'GlobalID_2': 'GlobalID_2', 'STATUS': 'STATUS', 'CreationDa': 'CreationDa', 'Creator': 'Creator', 'EditDate': 'EditDate', 'Editor': 'Editor', 'Shape__Len': 'Shape__Len', });
lyr_SA9_Distribution_Fiber_4.set('fieldAliases', {'v_plan': 'v_plan', 'Name': 'Name', 'Fiber_Capa': 'Fiber_Capa', 'RUS_Codes': 'RUS_Codes', 'Placement': 'Placement', 'Total_Leng': 'Total_Leng', 'Plant_Len': 'Plant_Len', 'GlobalID_2': 'GlobalID_2', 'ID': 'ID', 'STATUS': 'STATUS', 'CreationDa': 'CreationDa', 'Creator': 'Creator', 'EditDate': 'EditDate', 'Editor': 'Editor', 'Shape__Len': 'Shape__Len', });
lyr_SA9_Splice_Closure_5.set('fieldAliases', {'v_plan': 'v_plan', 'ID': 'ID', 'Name': 'Name', 'Splice_CT': 'Splice_CT', 'Note': 'Note', 'Type': 'Type', 'Size': 'Size', 'RUS_Codes': 'RUS_Codes', 'Lat': 'Lat', 'Lon': 'Lon', 'GlobalID_2': 'GlobalID_2', 'STATUS': 'STATUS', 'PigSplCT': 'PigSplCT', 'CreationDa': 'CreationDa', 'Creator': 'Creator', 'EditDate': 'EditDate', 'Editor': 'Editor', 'Build': 'Build', });
lyr_SA9_Multiport_6.set('fieldAliases', {'v_plan': 'v_plan', 'Number_of': 'Number_of', 'RUS_Codes': 'RUS_Codes', 'Build': 'Build', 'Name': 'Name', 'Lat': 'Lat', 'Lon': 'Lon', 'GlobalID_2': 'GlobalID_2', 'STATUS': 'STATUS', 'CreationDa': 'CreationDa', 'Creator': 'Creator', 'EditDate': 'EditDate', 'Editor': 'Editor', });
lyr_SA9_Cabinet_7.set('fieldAliases', {'v_plan': 'v_plan', 'ID': 'ID', 'Name': 'Name', 'Location': 'Location', 'Cab_Size': 'Cab_Size', 'Lat': 'Lat', 'Lon': 'Lon', 'GlobalID_2': 'GlobalID_2', 'STATUS': 'STATUS', 'CreationDa': 'CreationDa', 'Creator': 'Creator', 'EditDate': 'EditDate', 'Editor': 'Editor', 'RUS_Codes': 'RUS_Codes', });
lyr_SA9_Address_8.set('fieldAliases', {'v_plan': 'v_plan', 'Original_D': 'Original_D', 'Verified_D': 'Verified_D', 'NumFibers': 'NumFibers', 'Desktop_Ve': 'Desktop_Ve', 'Field_Requ': 'Field_Requ', 'Type': 'Type', 'Drop_Codes': 'Drop_Codes', 'SubTypes': 'SubTypes', 'id': 'id', 'Zip': 'Zip', 'City': 'City', 'FIPS': 'FIPS', 'State': 'State', 'Region': 'Region', 'Country': 'Country', 'LandUse': 'LandUse', 'PARCELAPN': 'PARCELAPN', 'Plus4Code': 'Plus4Code', 'Propdmpid': 'Propdmpid', 'StreetName': 'StreetName', 'UnitNumber': 'UnitNumber', 'UnitPrefix': 'UnitPrefix', 'StreetNumb': 'StreetNumb', 'StreetSuff': 'StreetSuff', 'StreetQuad': 'StreetQuad', 'StreetDire': 'StreetDire', 'Name': 'Name', 'GlobalID': 'GlobalID', 'StrctrDate': 'StrctrDate', 'FiberDate': 'FiberDate', 'CreationDa': 'CreationDa', 'Creator': 'Creator', 'EditDate': 'EditDate', 'Editor': 'Editor', 'Field_Veri': 'Field_Veri', 'Comments': 'Comments', });
lyr_SA9_Handhole_9.set('fieldAliases', {'v_plan': 'v_plan', 'ID': 'ID', 'Name': 'Name', 'HH_Dimensi': 'HH_Dimensi', 'RUS_Codes': 'RUS_Codes', 'Note': 'Note', 'Lat': 'Lat', 'Lon': 'Lon', 'GlobalID_2': 'GlobalID_2', 'STATUS': 'STATUS', 'CreationDa': 'CreationDa', 'Creator': 'Creator', 'EditDate': 'EditDate', 'Editor': 'Editor', });
lyr_SA9_Pigtail_Fiber_1.set('fieldImages', {'v_plan': 'TextEdit', 'Placement': 'TextEdit', 'Pigtail_Co': 'TextEdit', 'Total_Leng': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'GlobalID_2': 'TextEdit', 'CreationDa': 'DateTime', 'Creator': 'TextEdit', 'EditDate': 'DateTime', 'Editor': 'TextEdit', 'Shape__Len': 'TextEdit', });
lyr_SA9_Duct_2.set('fieldImages', {'v_plan': 'TextEdit', 'Material': 'TextEdit', 'Color': 'TextEdit', 'Nominal_Si': 'TextEdit', 'RUS_Codes': 'TextEdit', 'Total_Leng': 'TextEdit', 'Name': 'TextEdit', 'ID': 'TextEdit', 'Owner': 'TextEdit', 'GlobalID_2': 'TextEdit', 'STATUS': 'TextEdit', 'CreationDa': 'DateTime', 'Creator': 'TextEdit', 'EditDate': 'DateTime', 'Editor': 'TextEdit', 'Shape__Len': 'TextEdit', });
lyr_SA9_Drop_Fiber_3.set('fieldImages', {'v_plan': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Fiber_Capa': 'TextEdit', 'Placement': 'TextEdit', 'Total_Leng': 'TextEdit', 'GlobalID_2': 'TextEdit', 'STATUS': 'TextEdit', 'CreationDa': 'DateTime', 'Creator': 'TextEdit', 'EditDate': 'DateTime', 'Editor': 'TextEdit', 'Shape__Len': 'TextEdit', });
lyr_SA9_Distribution_Fiber_4.set('fieldImages', {'v_plan': 'TextEdit', 'Name': 'TextEdit', 'Fiber_Capa': 'TextEdit', 'RUS_Codes': 'TextEdit', 'Placement': 'TextEdit', 'Total_Leng': 'TextEdit', 'Plant_Len': 'TextEdit', 'GlobalID_2': 'TextEdit', 'ID': 'TextEdit', 'STATUS': 'TextEdit', 'CreationDa': 'DateTime', 'Creator': 'TextEdit', 'EditDate': 'DateTime', 'Editor': 'TextEdit', 'Shape__Len': 'TextEdit', });
lyr_SA9_Splice_Closure_5.set('fieldImages', {'v_plan': '', 'ID': '', 'Name': '', 'Splice_CT': '', 'Note': '', 'Type': '', 'Size': '', 'RUS_Codes': '', 'Lat': '', 'Lon': '', 'GlobalID_2': '', 'STATUS': '', 'PigSplCT': '', 'CreationDa': '', 'Creator': '', 'EditDate': '', 'Editor': '', 'Build': '', });
lyr_SA9_Multiport_6.set('fieldImages', {'v_plan': '', 'Number_of': '', 'RUS_Codes': '', 'Build': '', 'Name': '', 'Lat': '', 'Lon': '', 'GlobalID_2': '', 'STATUS': '', 'CreationDa': '', 'Creator': '', 'EditDate': '', 'Editor': '', });
lyr_SA9_Cabinet_7.set('fieldImages', {'v_plan': '', 'ID': '', 'Name': '', 'Location': '', 'Cab_Size': '', 'Lat': '', 'Lon': '', 'GlobalID_2': '', 'STATUS': '', 'CreationDa': '', 'Creator': '', 'EditDate': '', 'Editor': '', 'RUS_Codes': '', });
lyr_SA9_Address_8.set('fieldImages', {'v_plan': '', 'Original_D': '', 'Verified_D': '', 'NumFibers': '', 'Desktop_Ve': '', 'Field_Requ': '', 'Type': '', 'Drop_Codes': '', 'SubTypes': '', 'id': '', 'Zip': '', 'City': '', 'FIPS': '', 'State': '', 'Region': '', 'Country': '', 'LandUse': '', 'PARCELAPN': '', 'Plus4Code': '', 'Propdmpid': '', 'StreetName': '', 'UnitNumber': '', 'UnitPrefix': '', 'StreetNumb': '', 'StreetSuff': '', 'StreetQuad': '', 'StreetDire': '', 'Name': '', 'GlobalID': '', 'StrctrDate': '', 'FiberDate': '', 'CreationDa': '', 'Creator': '', 'EditDate': '', 'Editor': '', 'Field_Veri': '', 'Comments': '', });
lyr_SA9_Handhole_9.set('fieldImages', {'v_plan': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'HH_Dimensi': 'TextEdit', 'RUS_Codes': 'TextEdit', 'Note': 'TextEdit', 'Lat': 'TextEdit', 'Lon': 'TextEdit', 'GlobalID_2': 'TextEdit', 'STATUS': 'TextEdit', 'CreationDa': 'DateTime', 'Creator': 'TextEdit', 'EditDate': 'DateTime', 'Editor': 'TextEdit', });
lyr_SA9_Pigtail_Fiber_1.set('fieldLabels', {'v_plan': 'inline label - always visible', 'Placement': 'inline label - always visible', 'Pigtail_Co': 'inline label - always visible', 'Total_Leng': 'inline label - always visible', 'ID': 'inline label - always visible', 'Name': 'inline label - always visible', 'GlobalID_2': 'inline label - always visible', 'CreationDa': 'inline label - always visible', 'Creator': 'inline label - always visible', 'EditDate': 'inline label - always visible', 'Editor': 'inline label - always visible', 'Shape__Len': 'inline label - always visible', });
lyr_SA9_Duct_2.set('fieldLabels', {'v_plan': 'inline label - always visible', 'Material': 'inline label - always visible', 'Color': 'inline label - always visible', 'Nominal_Si': 'inline label - always visible', 'RUS_Codes': 'inline label - always visible', 'Total_Leng': 'inline label - always visible', 'Name': 'inline label - always visible', 'ID': 'inline label - always visible', 'Owner': 'inline label - always visible', 'GlobalID_2': 'inline label - always visible', 'STATUS': 'inline label - always visible', 'CreationDa': 'inline label - always visible', 'Creator': 'inline label - always visible', 'EditDate': 'inline label - always visible', 'Editor': 'inline label - always visible', 'Shape__Len': 'inline label - always visible', });
lyr_SA9_Drop_Fiber_3.set('fieldLabels', {'v_plan': 'inline label - always visible', 'ID': 'inline label - always visible', 'Name': 'inline label - always visible', 'Fiber_Capa': 'inline label - always visible', 'Placement': 'inline label - always visible', 'Total_Leng': 'inline label - always visible', 'GlobalID_2': 'inline label - always visible', 'STATUS': 'inline label - always visible', 'CreationDa': 'inline label - always visible', 'Creator': 'inline label - always visible', 'EditDate': 'inline label - always visible', 'Editor': 'inline label - always visible', 'Shape__Len': 'inline label - always visible', });
lyr_SA9_Distribution_Fiber_4.set('fieldLabels', {'v_plan': 'inline label - always visible', 'Name': 'inline label - always visible', 'Fiber_Capa': 'inline label - always visible', 'RUS_Codes': 'inline label - always visible', 'Placement': 'inline label - always visible', 'Total_Leng': 'inline label - always visible', 'Plant_Len': 'inline label - always visible', 'GlobalID_2': 'inline label - always visible', 'ID': 'inline label - always visible', 'STATUS': 'inline label - always visible', 'CreationDa': 'inline label - always visible', 'Creator': 'inline label - always visible', 'EditDate': 'inline label - always visible', 'Editor': 'inline label - always visible', 'Shape__Len': 'inline label - always visible', });
lyr_SA9_Splice_Closure_5.set('fieldLabels', {'v_plan': 'inline label - always visible', 'ID': 'inline label - always visible', 'Name': 'inline label - always visible', 'Splice_CT': 'inline label - always visible', 'Note': 'inline label - always visible', 'Type': 'inline label - always visible', 'Size': 'inline label - always visible', 'RUS_Codes': 'inline label - always visible', 'Lat': 'inline label - always visible', 'Lon': 'inline label - always visible', 'GlobalID_2': 'inline label - always visible', 'STATUS': 'inline label - always visible', 'PigSplCT': 'inline label - always visible', 'CreationDa': 'inline label - always visible', 'Creator': 'inline label - always visible', 'EditDate': 'inline label - always visible', 'Editor': 'inline label - always visible', 'Build': 'inline label - always visible', });
lyr_SA9_Multiport_6.set('fieldLabels', {'v_plan': 'inline label - always visible', 'Number_of': 'inline label - always visible', 'RUS_Codes': 'inline label - always visible', 'Build': 'inline label - always visible', 'Name': 'inline label - always visible', 'Lat': 'inline label - always visible', 'Lon': 'inline label - always visible', 'GlobalID_2': 'inline label - always visible', 'STATUS': 'inline label - always visible', 'CreationDa': 'inline label - always visible', 'Creator': 'inline label - always visible', 'EditDate': 'inline label - always visible', 'Editor': 'inline label - always visible', });
lyr_SA9_Cabinet_7.set('fieldLabels', {'v_plan': 'inline label - always visible', 'ID': 'inline label - always visible', 'Name': 'inline label - always visible', 'Location': 'inline label - always visible', 'Cab_Size': 'inline label - always visible', 'Lat': 'inline label - always visible', 'Lon': 'inline label - always visible', 'GlobalID_2': 'inline label - always visible', 'STATUS': 'inline label - always visible', 'CreationDa': 'inline label - always visible', 'Creator': 'inline label - always visible', 'EditDate': 'inline label - always visible', 'Editor': 'inline label - always visible', 'RUS_Codes': 'inline label - always visible', });
lyr_SA9_Address_8.set('fieldLabels', {'v_plan': 'inline label - always visible', 'Original_D': 'inline label - always visible', 'Verified_D': 'inline label - always visible', 'NumFibers': 'inline label - always visible', 'Desktop_Ve': 'inline label - always visible', 'Field_Requ': 'inline label - always visible', 'Type': 'inline label - always visible', 'Drop_Codes': 'inline label - always visible', 'SubTypes': 'inline label - always visible', 'id': 'inline label - always visible', 'Zip': 'inline label - always visible', 'City': 'inline label - always visible', 'FIPS': 'inline label - always visible', 'State': 'inline label - always visible', 'Region': 'inline label - always visible', 'Country': 'inline label - always visible', 'LandUse': 'inline label - always visible', 'PARCELAPN': 'inline label - always visible', 'Plus4Code': 'inline label - always visible', 'Propdmpid': 'inline label - always visible', 'StreetName': 'inline label - always visible', 'UnitNumber': 'inline label - always visible', 'UnitPrefix': 'inline label - always visible', 'StreetNumb': 'inline label - always visible', 'StreetSuff': 'inline label - always visible', 'StreetQuad': 'inline label - always visible', 'StreetDire': 'inline label - always visible', 'Name': 'inline label - always visible', 'GlobalID': 'inline label - always visible', 'StrctrDate': 'inline label - always visible', 'FiberDate': 'inline label - always visible', 'CreationDa': 'inline label - always visible', 'Creator': 'inline label - always visible', 'EditDate': 'inline label - always visible', 'Editor': 'inline label - always visible', 'Field_Veri': 'inline label - always visible', 'Comments': 'inline label - always visible', });
lyr_SA9_Handhole_9.set('fieldLabels', {'v_plan': 'inline label - always visible', 'ID': 'inline label - always visible', 'Name': 'inline label - always visible', 'HH_Dimensi': 'inline label - always visible', 'RUS_Codes': 'inline label - always visible', 'Note': 'inline label - always visible', 'Lat': 'inline label - always visible', 'Lon': 'inline label - always visible', 'GlobalID_2': 'inline label - always visible', 'STATUS': 'inline label - always visible', 'CreationDa': 'inline label - always visible', 'Creator': 'inline label - always visible', 'EditDate': 'inline label - always visible', 'Editor': 'inline label - always visible', });
lyr_SA9_Handhole_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});