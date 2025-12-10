/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 0.0, "minX": 0.0, "maxY": 577.0, "series": [{"data": [[0.0, 0.0], [0.1, 1.0], [0.2, 2.0], [0.3, 2.0], [0.4, 2.0], [0.5, 3.0], [0.6, 3.0], [0.7, 4.0], [0.8, 4.0], [0.9, 5.0], [1.0, 5.0], [1.1, 5.0], [1.2, 6.0], [1.3, 6.0], [1.4, 6.0], [1.5, 7.0], [1.6, 7.0], [1.7, 7.0], [1.8, 7.0], [1.9, 8.0], [2.0, 8.0], [2.1, 8.0], [2.2, 8.0], [2.3, 8.0], [2.4, 8.0], [2.5, 8.0], [2.6, 9.0], [2.7, 9.0], [2.8, 9.0], [2.9, 9.0], [3.0, 9.0], [3.1, 9.0], [3.2, 9.0], [3.3, 9.0], [3.4, 9.0], [3.5, 9.0], [3.6, 9.0], [3.7, 9.0], [3.8, 9.0], [3.9, 9.0], [4.0, 9.0], [4.1, 9.0], [4.2, 9.0], [4.3, 9.0], [4.4, 9.0], [4.5, 9.0], [4.6, 9.0], [4.7, 9.0], [4.8, 9.0], [4.9, 9.0], [5.0, 9.0], [5.1, 9.0], [5.2, 9.0], [5.3, 9.0], [5.4, 9.0], [5.5, 9.0], [5.6, 9.0], [5.7, 9.0], [5.8, 9.0], [5.9, 9.0], [6.0, 9.0], [6.1, 9.0], [6.2, 9.0], [6.3, 9.0], [6.4, 9.0], [6.5, 9.0], [6.6, 9.0], [6.7, 9.0], [6.8, 9.0], [6.9, 9.0], [7.0, 9.0], [7.1, 9.0], [7.2, 9.0], [7.3, 9.0], [7.4, 9.0], [7.5, 9.0], [7.6, 9.0], [7.7, 9.0], [7.8, 9.0], [7.9, 9.0], [8.0, 9.0], [8.1, 9.0], [8.2, 9.0], [8.3, 9.0], [8.4, 9.0], [8.5, 9.0], [8.6, 9.0], [8.7, 9.0], [8.8, 9.0], [8.9, 9.0], [9.0, 9.0], [9.1, 9.0], [9.2, 9.0], [9.3, 9.0], [9.4, 9.0], [9.5, 9.0], [9.6, 9.0], [9.7, 9.0], [9.8, 9.0], [9.9, 9.0], [10.0, 9.0], [10.1, 9.0], [10.2, 10.0], [10.3, 10.0], [10.4, 10.0], [10.5, 10.0], [10.6, 10.0], [10.7, 10.0], [10.8, 10.0], [10.9, 10.0], [11.0, 10.0], [11.1, 10.0], [11.2, 10.0], [11.3, 10.0], [11.4, 10.0], [11.5, 10.0], [11.6, 10.0], [11.7, 10.0], [11.8, 10.0], [11.9, 10.0], [12.0, 10.0], [12.1, 10.0], [12.2, 10.0], [12.3, 10.0], [12.4, 10.0], [12.5, 10.0], [12.6, 10.0], [12.7, 10.0], [12.8, 10.0], [12.9, 10.0], [13.0, 10.0], [13.1, 10.0], [13.2, 10.0], [13.3, 10.0], [13.4, 10.0], [13.5, 10.0], [13.6, 10.0], [13.7, 10.0], [13.8, 10.0], [13.9, 10.0], [14.0, 10.0], [14.1, 10.0], [14.2, 10.0], [14.3, 10.0], [14.4, 10.0], [14.5, 10.0], [14.6, 10.0], [14.7, 10.0], [14.8, 10.0], [14.9, 10.0], [15.0, 10.0], [15.1, 10.0], [15.2, 10.0], [15.3, 10.0], [15.4, 10.0], [15.5, 10.0], [15.6, 10.0], [15.7, 10.0], [15.8, 10.0], [15.9, 10.0], [16.0, 10.0], [16.1, 10.0], [16.2, 10.0], [16.3, 10.0], [16.4, 10.0], [16.5, 10.0], [16.6, 10.0], [16.7, 10.0], [16.8, 10.0], [16.9, 10.0], [17.0, 10.0], [17.1, 10.0], [17.2, 10.0], [17.3, 10.0], [17.4, 10.0], [17.5, 10.0], [17.6, 10.0], [17.7, 10.0], [17.8, 10.0], [17.9, 10.0], [18.0, 10.0], [18.1, 10.0], [18.2, 10.0], [18.3, 10.0], [18.4, 10.0], [18.5, 10.0], [18.6, 10.0], [18.7, 10.0], [18.8, 10.0], [18.9, 10.0], [19.0, 10.0], [19.1, 10.0], [19.2, 10.0], [19.3, 10.0], [19.4, 10.0], [19.5, 10.0], [19.6, 10.0], [19.7, 10.0], [19.8, 10.0], [19.9, 10.0], [20.0, 10.0], [20.1, 10.0], [20.2, 10.0], [20.3, 10.0], [20.4, 10.0], [20.5, 10.0], [20.6, 10.0], [20.7, 10.0], [20.8, 10.0], [20.9, 10.0], [21.0, 10.0], [21.1, 10.0], [21.2, 10.0], [21.3, 10.0], [21.4, 10.0], [21.5, 10.0], [21.6, 10.0], [21.7, 10.0], [21.8, 10.0], [21.9, 10.0], [22.0, 10.0], [22.1, 10.0], [22.2, 10.0], [22.3, 10.0], [22.4, 10.0], [22.5, 10.0], [22.6, 10.0], [22.7, 10.0], [22.8, 10.0], [22.9, 10.0], [23.0, 10.0], [23.1, 10.0], [23.2, 10.0], [23.3, 10.0], [23.4, 10.0], [23.5, 10.0], [23.6, 10.0], [23.7, 10.0], [23.8, 10.0], [23.9, 10.0], [24.0, 10.0], [24.1, 10.0], [24.2, 10.0], [24.3, 10.0], [24.4, 10.0], [24.5, 10.0], [24.6, 10.0], [24.7, 10.0], [24.8, 10.0], [24.9, 10.0], [25.0, 10.0], [25.1, 10.0], [25.2, 10.0], [25.3, 10.0], [25.4, 10.0], [25.5, 10.0], [25.6, 10.0], [25.7, 10.0], [25.8, 10.0], [25.9, 10.0], [26.0, 10.0], [26.1, 10.0], [26.2, 10.0], [26.3, 10.0], [26.4, 10.0], [26.5, 10.0], [26.6, 10.0], [26.7, 10.0], [26.8, 10.0], [26.9, 10.0], [27.0, 10.0], [27.1, 10.0], [27.2, 10.0], [27.3, 10.0], [27.4, 10.0], [27.5, 10.0], [27.6, 10.0], [27.7, 10.0], [27.8, 10.0], [27.9, 10.0], [28.0, 10.0], [28.1, 10.0], [28.2, 10.0], [28.3, 10.0], [28.4, 10.0], [28.5, 10.0], [28.6, 10.0], [28.7, 10.0], [28.8, 10.0], [28.9, 10.0], [29.0, 10.0], [29.1, 10.0], [29.2, 10.0], [29.3, 10.0], [29.4, 10.0], [29.5, 10.0], [29.6, 10.0], [29.7, 10.0], [29.8, 10.0], [29.9, 10.0], [30.0, 10.0], [30.1, 10.0], [30.2, 10.0], [30.3, 10.0], [30.4, 10.0], [30.5, 10.0], [30.6, 10.0], [30.7, 10.0], [30.8, 10.0], [30.9, 10.0], [31.0, 10.0], [31.1, 10.0], [31.2, 10.0], [31.3, 10.0], [31.4, 10.0], [31.5, 10.0], [31.6, 10.0], [31.7, 10.0], [31.8, 10.0], [31.9, 10.0], [32.0, 10.0], [32.1, 10.0], [32.2, 10.0], [32.3, 10.0], [32.4, 10.0], [32.5, 10.0], [32.6, 10.0], [32.7, 10.0], [32.8, 10.0], [32.9, 10.0], [33.0, 10.0], [33.1, 10.0], [33.2, 10.0], [33.3, 10.0], [33.4, 10.0], [33.5, 10.0], [33.6, 10.0], [33.7, 10.0], [33.8, 10.0], [33.9, 10.0], [34.0, 10.0], [34.1, 10.0], [34.2, 10.0], [34.3, 10.0], [34.4, 11.0], [34.5, 11.0], [34.6, 11.0], [34.7, 11.0], [34.8, 11.0], [34.9, 11.0], [35.0, 11.0], [35.1, 11.0], [35.2, 11.0], [35.3, 11.0], [35.4, 11.0], [35.5, 11.0], [35.6, 11.0], [35.7, 11.0], [35.8, 11.0], [35.9, 11.0], [36.0, 11.0], [36.1, 11.0], [36.2, 11.0], [36.3, 11.0], [36.4, 11.0], [36.5, 11.0], [36.6, 11.0], [36.7, 11.0], [36.8, 11.0], [36.9, 11.0], [37.0, 11.0], [37.1, 11.0], [37.2, 11.0], [37.3, 11.0], [37.4, 11.0], [37.5, 11.0], [37.6, 11.0], [37.7, 11.0], [37.8, 11.0], [37.9, 11.0], [38.0, 11.0], [38.1, 11.0], [38.2, 11.0], [38.3, 11.0], [38.4, 11.0], [38.5, 11.0], [38.6, 11.0], [38.7, 11.0], [38.8, 11.0], [38.9, 11.0], [39.0, 11.0], [39.1, 11.0], [39.2, 11.0], [39.3, 11.0], [39.4, 11.0], [39.5, 11.0], [39.6, 11.0], [39.7, 11.0], [39.8, 11.0], [39.9, 11.0], [40.0, 11.0], [40.1, 11.0], [40.2, 11.0], [40.3, 11.0], [40.4, 11.0], [40.5, 11.0], [40.6, 11.0], [40.7, 11.0], [40.8, 11.0], [40.9, 11.0], [41.0, 11.0], [41.1, 11.0], [41.2, 11.0], [41.3, 11.0], [41.4, 11.0], [41.5, 11.0], [41.6, 11.0], [41.7, 11.0], [41.8, 11.0], [41.9, 11.0], [42.0, 11.0], [42.1, 11.0], [42.2, 11.0], [42.3, 11.0], [42.4, 11.0], [42.5, 11.0], [42.6, 11.0], [42.7, 11.0], [42.8, 11.0], [42.9, 11.0], [43.0, 11.0], [43.1, 11.0], [43.2, 11.0], [43.3, 11.0], [43.4, 11.0], [43.5, 11.0], [43.6, 11.0], [43.7, 11.0], [43.8, 11.0], [43.9, 11.0], [44.0, 11.0], [44.1, 11.0], [44.2, 11.0], [44.3, 11.0], [44.4, 11.0], [44.5, 11.0], [44.6, 11.0], [44.7, 11.0], [44.8, 11.0], [44.9, 11.0], [45.0, 11.0], [45.1, 11.0], [45.2, 11.0], [45.3, 11.0], [45.4, 11.0], [45.5, 11.0], [45.6, 11.0], [45.7, 11.0], [45.8, 11.0], [45.9, 11.0], [46.0, 11.0], [46.1, 11.0], [46.2, 11.0], [46.3, 11.0], [46.4, 11.0], [46.5, 11.0], [46.6, 11.0], [46.7, 11.0], [46.8, 11.0], [46.9, 11.0], [47.0, 11.0], [47.1, 11.0], [47.2, 11.0], [47.3, 11.0], [47.4, 11.0], [47.5, 11.0], [47.6, 11.0], [47.7, 11.0], [47.8, 11.0], [47.9, 11.0], [48.0, 11.0], [48.1, 11.0], [48.2, 11.0], [48.3, 11.0], [48.4, 11.0], [48.5, 11.0], [48.6, 11.0], [48.7, 11.0], [48.8, 11.0], [48.9, 11.0], [49.0, 11.0], [49.1, 11.0], [49.2, 11.0], [49.3, 11.0], [49.4, 11.0], [49.5, 11.0], [49.6, 11.0], [49.7, 11.0], [49.8, 11.0], [49.9, 11.0], [50.0, 11.0], [50.1, 11.0], [50.2, 11.0], [50.3, 11.0], [50.4, 11.0], [50.5, 11.0], [50.6, 11.0], [50.7, 11.0], [50.8, 11.0], [50.9, 11.0], [51.0, 11.0], [51.1, 11.0], [51.2, 11.0], [51.3, 11.0], [51.4, 11.0], [51.5, 11.0], [51.6, 11.0], [51.7, 11.0], [51.8, 11.0], [51.9, 11.0], [52.0, 11.0], [52.1, 11.0], [52.2, 11.0], [52.3, 11.0], [52.4, 11.0], [52.5, 11.0], [52.6, 11.0], [52.7, 11.0], [52.8, 11.0], [52.9, 11.0], [53.0, 11.0], [53.1, 11.0], [53.2, 12.0], [53.3, 12.0], [53.4, 12.0], [53.5, 12.0], [53.6, 12.0], [53.7, 12.0], [53.8, 12.0], [53.9, 12.0], [54.0, 12.0], [54.1, 12.0], [54.2, 12.0], [54.3, 12.0], [54.4, 12.0], [54.5, 12.0], [54.6, 12.0], [54.7, 12.0], [54.8, 12.0], [54.9, 12.0], [55.0, 12.0], [55.1, 12.0], [55.2, 12.0], [55.3, 12.0], [55.4, 12.0], [55.5, 12.0], [55.6, 12.0], [55.7, 12.0], [55.8, 12.0], [55.9, 12.0], [56.0, 12.0], [56.1, 12.0], [56.2, 12.0], [56.3, 12.0], [56.4, 12.0], [56.5, 12.0], [56.6, 12.0], [56.7, 12.0], [56.8, 12.0], [56.9, 12.0], [57.0, 12.0], [57.1, 12.0], [57.2, 12.0], [57.3, 12.0], [57.4, 12.0], [57.5, 12.0], [57.6, 12.0], [57.7, 12.0], [57.8, 12.0], [57.9, 12.0], [58.0, 12.0], [58.1, 12.0], [58.2, 12.0], [58.3, 12.0], [58.4, 12.0], [58.5, 12.0], [58.6, 12.0], [58.7, 12.0], [58.8, 12.0], [58.9, 12.0], [59.0, 12.0], [59.1, 12.0], [59.2, 12.0], [59.3, 12.0], [59.4, 12.0], [59.5, 12.0], [59.6, 12.0], [59.7, 12.0], [59.8, 12.0], [59.9, 12.0], [60.0, 12.0], [60.1, 12.0], [60.2, 12.0], [60.3, 12.0], [60.4, 12.0], [60.5, 12.0], [60.6, 12.0], [60.7, 12.0], [60.8, 12.0], [60.9, 12.0], [61.0, 12.0], [61.1, 12.0], [61.2, 12.0], [61.3, 12.0], [61.4, 12.0], [61.5, 12.0], [61.6, 12.0], [61.7, 12.0], [61.8, 12.0], [61.9, 12.0], [62.0, 12.0], [62.1, 12.0], [62.2, 12.0], [62.3, 12.0], [62.4, 12.0], [62.5, 12.0], [62.6, 12.0], [62.7, 12.0], [62.8, 12.0], [62.9, 12.0], [63.0, 12.0], [63.1, 12.0], [63.2, 12.0], [63.3, 12.0], [63.4, 12.0], [63.5, 12.0], [63.6, 12.0], [63.7, 12.0], [63.8, 12.0], [63.9, 13.0], [64.0, 13.0], [64.1, 13.0], [64.2, 13.0], [64.3, 13.0], [64.4, 13.0], [64.5, 13.0], [64.6, 13.0], [64.7, 13.0], [64.8, 13.0], [64.9, 13.0], [65.0, 13.0], [65.1, 13.0], [65.2, 13.0], [65.3, 13.0], [65.4, 13.0], [65.5, 13.0], [65.6, 13.0], [65.7, 13.0], [65.8, 13.0], [65.9, 13.0], [66.0, 13.0], [66.1, 13.0], [66.2, 13.0], [66.3, 13.0], [66.4, 13.0], [66.5, 13.0], [66.6, 13.0], [66.7, 13.0], [66.8, 13.0], [66.9, 13.0], [67.0, 13.0], [67.1, 13.0], [67.2, 13.0], [67.3, 13.0], [67.4, 13.0], [67.5, 13.0], [67.6, 13.0], [67.7, 13.0], [67.8, 13.0], [67.9, 13.0], [68.0, 13.0], [68.1, 13.0], [68.2, 13.0], [68.3, 13.0], [68.4, 13.0], [68.5, 13.0], [68.6, 13.0], [68.7, 13.0], [68.8, 13.0], [68.9, 13.0], [69.0, 13.0], [69.1, 13.0], [69.2, 13.0], [69.3, 13.0], [69.4, 13.0], [69.5, 13.0], [69.6, 13.0], [69.7, 13.0], [69.8, 13.0], [69.9, 13.0], [70.0, 13.0], [70.1, 13.0], [70.2, 13.0], [70.3, 13.0], [70.4, 13.0], [70.5, 13.0], [70.6, 13.0], [70.7, 13.0], [70.8, 13.0], [70.9, 13.0], [71.0, 13.0], [71.1, 13.0], [71.2, 13.0], [71.3, 13.0], [71.4, 13.0], [71.5, 13.0], [71.6, 13.0], [71.7, 13.0], [71.8, 14.0], [71.9, 14.0], [72.0, 14.0], [72.1, 14.0], [72.2, 14.0], [72.3, 14.0], [72.4, 14.0], [72.5, 14.0], [72.6, 14.0], [72.7, 14.0], [72.8, 14.0], [72.9, 14.0], [73.0, 14.0], [73.1, 14.0], [73.2, 14.0], [73.3, 14.0], [73.4, 14.0], [73.5, 14.0], [73.6, 14.0], [73.7, 14.0], [73.8, 14.0], [73.9, 14.0], [74.0, 14.0], [74.1, 14.0], [74.2, 14.0], [74.3, 14.0], [74.4, 14.0], [74.5, 14.0], [74.6, 14.0], [74.7, 14.0], [74.8, 14.0], [74.9, 14.0], [75.0, 14.0], [75.1, 14.0], [75.2, 14.0], [75.3, 14.0], [75.4, 14.0], [75.5, 14.0], [75.6, 14.0], [75.7, 14.0], [75.8, 14.0], [75.9, 14.0], [76.0, 14.0], [76.1, 14.0], [76.2, 14.0], [76.3, 14.0], [76.4, 14.0], [76.5, 14.0], [76.6, 14.0], [76.7, 14.0], [76.8, 14.0], [76.9, 14.0], [77.0, 14.0], [77.1, 14.0], [77.2, 14.0], [77.3, 14.0], [77.4, 14.0], [77.5, 14.0], [77.6, 14.0], [77.7, 14.0], [77.8, 14.0], [77.9, 15.0], [78.0, 15.0], [78.1, 15.0], [78.2, 15.0], [78.3, 15.0], [78.4, 15.0], [78.5, 15.0], [78.6, 15.0], [78.7, 15.0], [78.8, 15.0], [78.9, 15.0], [79.0, 15.0], [79.1, 15.0], [79.2, 15.0], [79.3, 15.0], [79.4, 15.0], [79.5, 15.0], [79.6, 15.0], [79.7, 15.0], [79.8, 15.0], [79.9, 15.0], [80.0, 15.0], [80.1, 15.0], [80.2, 15.0], [80.3, 15.0], [80.4, 15.0], [80.5, 15.0], [80.6, 15.0], [80.7, 15.0], [80.8, 15.0], [80.9, 15.0], [81.0, 15.0], [81.1, 15.0], [81.2, 15.0], [81.3, 15.0], [81.4, 15.0], [81.5, 15.0], [81.6, 15.0], [81.7, 15.0], [81.8, 15.0], [81.9, 15.0], [82.0, 15.0], [82.1, 15.0], [82.2, 15.0], [82.3, 15.0], [82.4, 15.0], [82.5, 16.0], [82.6, 16.0], [82.7, 16.0], [82.8, 16.0], [82.9, 16.0], [83.0, 16.0], [83.1, 16.0], [83.2, 16.0], [83.3, 16.0], [83.4, 16.0], [83.5, 16.0], [83.6, 16.0], [83.7, 16.0], [83.8, 16.0], [83.9, 16.0], [84.0, 16.0], [84.1, 16.0], [84.2, 16.0], [84.3, 16.0], [84.4, 16.0], [84.5, 16.0], [84.6, 16.0], [84.7, 16.0], [84.8, 16.0], [84.9, 16.0], [85.0, 16.0], [85.1, 16.0], [85.2, 16.0], [85.3, 16.0], [85.4, 16.0], [85.5, 16.0], [85.6, 16.0], [85.7, 16.0], [85.8, 16.0], [85.9, 17.0], [86.0, 17.0], [86.1, 17.0], [86.2, 17.0], [86.3, 17.0], [86.4, 17.0], [86.5, 17.0], [86.6, 17.0], [86.7, 17.0], [86.8, 17.0], [86.9, 17.0], [87.0, 17.0], [87.1, 17.0], [87.2, 17.0], [87.3, 17.0], [87.4, 17.0], [87.5, 17.0], [87.6, 17.0], [87.7, 17.0], [87.8, 17.0], [87.9, 17.0], [88.0, 17.0], [88.1, 17.0], [88.2, 17.0], [88.3, 17.0], [88.4, 17.0], [88.5, 17.0], [88.6, 17.0], [88.7, 18.0], [88.8, 18.0], [88.9, 18.0], [89.0, 18.0], [89.1, 18.0], [89.2, 18.0], [89.3, 18.0], [89.4, 18.0], [89.5, 18.0], [89.6, 18.0], [89.7, 18.0], [89.8, 18.0], [89.9, 18.0], [90.0, 18.0], [90.1, 18.0], [90.2, 18.0], [90.3, 18.0], [90.4, 18.0], [90.5, 18.0], [90.6, 18.0], [90.7, 18.0], [90.8, 18.0], [90.9, 18.0], [91.0, 19.0], [91.1, 19.0], [91.2, 19.0], [91.3, 19.0], [91.4, 19.0], [91.5, 19.0], [91.6, 19.0], [91.7, 19.0], [91.8, 19.0], [91.9, 19.0], [92.0, 19.0], [92.1, 19.0], [92.2, 19.0], [92.3, 19.0], [92.4, 19.0], [92.5, 19.0], [92.6, 19.0], [92.7, 19.0], [92.8, 20.0], [92.9, 20.0], [93.0, 20.0], [93.1, 20.0], [93.2, 20.0], [93.3, 20.0], [93.4, 20.0], [93.5, 20.0], [93.6, 20.0], [93.7, 20.0], [93.8, 20.0], [93.9, 20.0], [94.0, 20.0], [94.1, 20.0], [94.2, 20.0], [94.3, 21.0], [94.4, 21.0], [94.5, 21.0], [94.6, 21.0], [94.7, 21.0], [94.8, 21.0], [94.9, 21.0], [95.0, 21.0], [95.1, 21.0], [95.2, 21.0], [95.3, 22.0], [95.4, 22.0], [95.5, 22.0], [95.6, 22.0], [95.7, 22.0], [95.8, 22.0], [95.9, 22.0], [96.0, 22.0], [96.1, 22.0], [96.2, 23.0], [96.3, 23.0], [96.4, 23.0], [96.5, 23.0], [96.6, 23.0], [96.7, 23.0], [96.8, 23.0], [96.9, 24.0], [97.0, 24.0], [97.1, 24.0], [97.2, 24.0], [97.3, 24.0], [97.4, 25.0], [97.5, 25.0], [97.6, 25.0], [97.7, 25.0], [97.8, 26.0], [97.9, 26.0], [98.0, 26.0], [98.1, 27.0], [98.2, 27.0], [98.3, 27.0], [98.4, 28.0], [98.5, 28.0], [98.6, 29.0], [98.7, 29.0], [98.8, 30.0], [98.9, 31.0], [99.0, 31.0], [99.1, 32.0], [99.2, 34.0], [99.3, 35.0], [99.4, 37.0], [99.5, 40.0], [99.6, 44.0], [99.7, 51.0], [99.8, 65.0], [99.9, 113.0]], "isOverall": false, "label": "GetAccountByAlias", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 390.0, "minX": 0.0, "maxY": 4578370.0, "series": [{"data": [[0.0, 4578370.0], [300.0, 1360.0], [100.0, 2698.0], [200.0, 434.0], [400.0, 390.0], [500.0, 462.0]], "isOverall": false, "label": "GetAccountByAlias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 500.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 225.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 2291632.0, "series": [{"data": [[0.0, 2291632.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 225.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 34.73785710294623, "minX": 1.76538864E12, "maxY": 50.0, "series": [{"data": [[1.76538876E12, 50.0], [1.76538894E12, 50.0], [1.76538924E12, 50.0], [1.76538906E12, 50.0], [1.76538888E12, 50.0], [1.76538918E12, 50.0], [1.7653887E12, 50.0], [1.765389E12, 50.0], [1.76538864E12, 34.73785710294623], [1.76538882E12, 50.0], [1.76538912E12, 50.0]], "isOverall": false, "label": "Thread Group", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76538924E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 1.7474120082815725, "minX": 1.0, "maxY": 18.316239316239322, "series": [{"data": [[2.0, 2.1980198019801986], [3.0, 1.7474120082815725], [4.0, 1.9414758269720087], [5.0, 1.970006816632582], [6.0, 2.129110840438488], [7.0, 2.2018250134192225], [8.0, 2.542051003798152], [9.0, 2.934399117971331], [10.0, 4.328011611030474], [11.0, 4.576842105263154], [12.0, 4.638584667228302], [13.0, 15.574750830564767], [14.0, 4.900410076157005], [15.0, 5.525696594427252], [16.0, 5.734016887816647], [17.0, 6.276166456494325], [18.0, 7.074607329842926], [19.0, 6.565141864504935], [20.0, 6.467924528301895], [21.0, 6.886174347584689], [22.0, 6.197076850542207], [23.0, 6.766650222002951], [24.0, 8.04196978175714], [25.0, 7.845784418356468], [26.0, 7.693548387096774], [27.0, 8.094129554655837], [28.0, 9.485891647855523], [29.0, 18.316239316239322], [30.0, 10.505899705014768], [31.0, 10.427130044843045], [32.0, 9.63506036217301], [33.0, 8.759267530147381], [34.0, 9.030396475770953], [35.0, 8.888985255854308], [36.0, 8.888987962550159], [37.0, 10.230212765957434], [38.0, 10.567947516401142], [39.0, 9.970700636942695], [40.0, 11.839980059820542], [41.0, 13.11416262789446], [42.0, 13.81613611416023], [43.0, 14.48855835240272], [44.0, 14.661369863013714], [45.0, 13.796899224806209], [46.0, 14.197024114930704], [47.0, 11.623602484472114], [48.0, 13.247685185185206], [49.0, 12.729148753224417], [50.0, 13.238458658664161], [1.0, 2.3820754716981156]], "isOverall": false, "label": "GetAccountByAlias", "isController": false}, {"data": [[49.16573067168304, 13.063323104364569]], "isOverall": false, "label": "GetAccountByAlias-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 371661.0333333333, "minX": 1.76538864E12, "maxY": 3505537.216666667, "series": [{"data": [[1.76538876E12, 3264043.85], [1.76538894E12, 2647117.8666666667], [1.76538924E12, 1903877.6666666667], [1.76538906E12, 3253022.55], [1.76538888E12, 2667593.0], [1.76538918E12, 3452337.5166666666], [1.7653887E12, 3219127.3333333335], [1.765389E12, 2873787.433333333], [1.76538864E12, 1724080.7], [1.76538882E12, 3029639.8333333335], [1.76538912E12, 3505537.216666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.76538876E12, 703636.9666666667], [1.76538894E12, 570644.2666666667], [1.76538924E12, 410423.5], [1.76538906E12, 701260.6666666666], [1.76538888E12, 575058.6666666666], [1.76538918E12, 744226.9], [1.7653887E12, 693953.7666666667], [1.765389E12, 619508.2333333333], [1.76538864E12, 371661.0333333333], [1.76538882E12, 653105.7333333333], [1.76538912E12, 755696.0333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76538924E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 10.11191819858081, "minX": 1.76538864E12, "maxY": 15.55123042970831, "series": [{"data": [[1.76538876E12, 12.6109152925404], [1.76538894E12, 15.55123042970831], [1.76538924E12, 12.659452817232216], [1.76538906E12, 12.656954903121788], [1.76538888E12, 15.426034358233776], [1.76538918E12, 11.925383575896147], [1.7653887E12, 12.788910168991572], [1.765389E12, 14.32287553843295], [1.76538864E12, 10.11191819858081], [1.76538882E12, 13.586128422697538], [1.76538912E12, 11.744194810955863]], "isOverall": false, "label": "GetAccountByAlias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76538924E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 10.04229759177512, "minX": 1.76538864E12, "maxY": 15.485746147027786, "series": [{"data": [[1.76538876E12, 12.551709453961449], [1.76538894E12, 15.485746147027786], [1.76538924E12, 12.604915248111508], [1.76538906E12, 12.601671038158592], [1.76538888E12, 15.36211824184864], [1.76538918E12, 11.872639647935488], [1.7653887E12, 12.731263653347037], [1.765389E12, 14.262736234188512], [1.76538864E12, 10.04229759177512], [1.76538882E12, 13.52789941312195], [1.76538912E12, 11.689693752968717]], "isOverall": false, "label": "GetAccountByAlias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76538924E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.003285844956797323, "minX": 1.76538864E12, "maxY": 0.004853167729627561, "series": [{"data": [[1.76538876E12, 0.0038114351486839837], [1.76538894E12, 0.003743147311042535], [1.76538924E12, 0.003447901984170059], [1.76538906E12, 0.0035070648955072975], [1.76538888E12, 0.003987825010317783], [1.76538918E12, 0.003436138450070401], [1.7653887E12, 0.003997144286221064], [1.765389E12, 0.0038070427897243233], [1.76538864E12, 0.004853167729627561], [1.76538882E12, 0.003970056507440426], [1.76538912E12, 0.003285844956797323]], "isOverall": false, "label": "GetAccountByAlias", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76538924E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.76538864E12, "maxY": 577.0, "series": [{"data": [[1.76538876E12, 508.0], [1.76538894E12, 425.0], [1.76538924E12, 405.0], [1.76538906E12, 356.0], [1.76538888E12, 577.0], [1.76538918E12, 415.0], [1.7653887E12, 554.0], [1.765389E12, 550.0], [1.76538864E12, 514.0], [1.76538882E12, 438.0], [1.76538912E12, 361.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.76538876E12, 2.0], [1.76538894E12, 0.0], [1.76538924E12, 1.0], [1.76538906E12, 1.0], [1.76538888E12, 1.0], [1.76538918E12, 1.0], [1.7653887E12, 2.0], [1.765389E12, 1.0], [1.76538864E12, 0.0], [1.76538882E12, 1.0], [1.76538912E12, 1.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.76538876E12, 14.0], [1.76538894E12, 21.0], [1.76538924E12, 16.0], [1.76538906E12, 18.0], [1.76538888E12, 22.0], [1.76538918E12, 18.0], [1.7653887E12, 22.0], [1.765389E12, 20.0], [1.76538864E12, 21.0], [1.76538882E12, 20.0], [1.76538912E12, 13.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.76538876E12, 21.0], [1.76538894E12, 43.9900000000016], [1.76538924E12, 28.9900000000016], [1.76538906E12, 29.0], [1.76538888E12, 59.0], [1.76538918E12, 28.0], [1.7653887E12, 43.0], [1.765389E12, 40.0], [1.76538864E12, 29.0], [1.76538882E12, 30.0], [1.76538912E12, 19.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.76538876E12, 11.0], [1.76538894E12, 14.0], [1.76538924E12, 11.0], [1.76538906E12, 11.0], [1.76538888E12, 14.0], [1.76538918E12, 11.0], [1.7653887E12, 13.0], [1.765389E12, 12.0], [1.76538864E12, 13.0], [1.76538882E12, 12.0], [1.76538912E12, 10.0]], "isOverall": false, "label": "Median", "isController": false}, {"data": [[1.76538876E12, 15.0], [1.76538894E12, 24.0], [1.76538924E12, 18.0], [1.76538906E12, 20.0], [1.76538888E12, 27.0], [1.76538918E12, 22.0], [1.7653887E12, 27.0], [1.765389E12, 24.0], [1.76538864E12, 24.0], [1.76538882E12, 22.0], [1.76538912E12, 14.0]], "isOverall": false, "label": "95th percentile", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76538924E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 2.0, "minX": 18.0, "maxY": 26.0, "series": [{"data": [[18.0, 2.0], [457.0, 12.0], [661.0, 2.0], [796.0, 18.0], [950.0, 23.0], [1215.0, 24.0], [1469.0, 15.0], [1493.0, 16.0], [1589.0, 4.0], [1557.0, 22.0], [1594.0, 19.0], [1588.0, 26.0], [1539.0, 26.0], [1620.0, 19.0], [1646.0, 19.0], [1727.0, 18.0], [1702.0, 19.0], [1677.0, 20.0], [1769.0, 2.0], [1877.0, 24.0], [1865.0, 16.0], [1885.0, 16.0], [1931.0, 12.0], [1953.0, 19.0], [2027.0, 17.0], [1994.0, 19.0], [2088.0, 17.0], [2140.0, 23.0], [2168.0, 22.0], [2096.0, 21.0], [2058.0, 15.0], [2200.0, 4.0], [2196.0, 20.0], [2206.0, 14.0], [2406.0, 2.0], [2380.0, 3.0], [2344.0, 17.0], [2356.0, 15.0], [2386.0, 19.0], [2402.0, 20.0], [2418.0, 13.0], [2554.0, 6.0], [2524.0, 20.0], [2556.0, 17.0], [2528.0, 16.0], [2454.0, 18.0], [2440.0, 14.0], [2612.0, 19.0], [2632.0, 15.0], [2684.0, 17.0], [2584.0, 18.0], [2582.0, 15.0], [2690.0, 4.0], [2796.0, 18.0], [2806.0, 17.0], [2756.0, 17.0], [2718.0, 18.0], [2914.0, 16.0], [2858.0, 12.0], [2932.0, 15.0], [2934.0, 14.0], [2896.0, 15.0], [2894.0, 15.0], [2890.0, 17.0], [2868.0, 15.0], [3050.0, 15.0], [3042.0, 12.0], [2952.0, 15.0], [3036.0, 14.0], [2974.0, 13.0], [3094.0, 12.0], [3192.0, 2.0], [3140.0, 5.0], [3150.0, 15.0], [3072.0, 7.0], [3134.0, 13.0], [3096.0, 13.0], [3102.0, 15.0], [3198.0, 14.0], [3114.0, 15.0], [3108.0, 15.0], [3310.0, 14.0], [3284.0, 8.0], [3212.0, 6.0], [3214.0, 15.0], [3258.0, 15.0], [3292.0, 14.0], [3272.0, 14.0], [3236.0, 14.0], [3250.0, 15.0], [3354.0, 14.0], [3392.0, 7.0], [3340.0, 13.0], [3380.0, 14.0], [3370.0, 14.0], [3346.0, 14.0], [3438.0, 13.0], [3448.0, 14.0], [3428.0, 13.0], [3402.0, 14.0], [3414.0, 14.0], [3336.0, 13.0], [3390.0, 13.0], [3408.0, 14.0], [3416.0, 13.0], [3418.0, 13.0], [3562.0, 13.0], [3500.0, 10.0], [3490.0, 13.0], [3506.0, 13.0], [3486.0, 12.0], [3556.0, 13.0], [3534.0, 13.0], [3576.0, 13.0], [3538.0, 13.0], [3536.0, 13.0], [3550.0, 13.0], [3514.0, 13.0], [3508.0, 13.0], [3512.0, 14.0], [3472.0, 13.0], [3470.0, 13.0], [3604.0, 13.0], [3592.0, 13.0], [3650.0, 11.0], [3678.0, 13.0], [3668.0, 13.0], [3586.0, 13.0], [3646.0, 12.0], [3642.0, 12.0], [3622.0, 13.0], [3648.0, 13.0], [3696.0, 12.0], [3612.0, 13.0], [3664.0, 12.0], [3600.0, 12.0], [3602.0, 12.0], [3596.0, 12.0], [3838.0, 11.0], [3778.0, 12.0], [3740.0, 9.0], [3760.0, 12.0], [3772.0, 10.0], [3714.0, 12.0], [3720.0, 12.0], [3734.0, 13.0], [3736.0, 12.0], [3742.0, 13.0], [3822.0, 12.0], [3798.0, 13.0], [3804.0, 12.0], [3792.0, 12.0], [3866.0, 12.0], [3914.0, 12.0], [3956.0, 11.0], [3906.0, 12.0], [3950.0, 11.0], [3920.0, 11.0], [3918.0, 12.0], [3946.0, 11.0], [3848.0, 12.0], [3854.0, 12.0], [3882.0, 12.0], [3890.0, 12.0], [3888.0, 12.0], [3874.0, 12.0], [3872.0, 12.0], [3894.0, 12.0], [3896.0, 12.0], [3844.0, 11.0], [4088.0, 11.0], [3978.0, 11.0], [4052.0, 12.0], [4058.0, 11.0], [4056.0, 11.0], [4046.0, 11.0], [4034.0, 11.0], [4048.0, 12.0], [4028.0, 12.0], [4016.0, 11.0], [4010.0, 11.0], [4064.0, 11.0], [4086.0, 11.0], [4074.0, 11.0], [4068.0, 11.0], [4066.0, 12.0], [4128.0, 11.0], [4108.0, 11.0], [4160.0, 11.0], [4180.0, 11.0], [4204.0, 11.0], [4220.0, 11.0], [4132.0, 11.0], [4136.0, 11.0], [4148.0, 11.0], [4144.0, 11.0], [4276.0, 11.0], [4280.0, 11.0], [4316.0, 11.0], [4308.0, 11.0], [4300.0, 11.0], [4348.0, 10.0], [4272.0, 11.0], [4224.0, 11.0], [4352.0, 11.0], [4464.0, 11.0], [4432.0, 10.0], [4420.0, 10.0], [4440.0, 11.0], [4368.0, 11.0], [4484.0, 11.0], [4392.0, 11.0], [4576.0, 11.0], [4404.0, 11.0], [4556.0, 10.0], [4600.0, 10.0], [4512.0, 10.0], [4504.0, 10.0], [4520.0, 11.0], [4528.0, 10.0], [4724.0, 10.0], [4656.0, 10.0], [4608.0, 10.0], [4728.0, 10.0], [4708.0, 10.0], [4752.0, 10.0], [4736.0, 10.0], [4696.0, 10.0], [4664.0, 10.0], [4684.0, 10.0], [4680.0, 10.0], [4672.0, 10.0], [4676.0, 10.0], [4700.0, 10.0], [4704.0, 10.0], [4916.0, 10.0], [4928.0, 10.0], [4157.0, 10.0], [4213.0, 11.0], [4101.0, 11.0], [4309.0, 11.0], [4317.0, 11.0], [4293.0, 11.0], [4205.0, 11.0], [4173.0, 11.0], [4181.0, 11.0], [4165.0, 11.0], [4209.0, 11.0], [4113.0, 11.0], [4121.0, 11.0], [4109.0, 12.0], [4141.0, 11.0], [4137.0, 11.0], [4129.0, 11.0], [4337.0, 11.0], [4277.0, 11.0], [4281.0, 11.0], [4333.0, 11.0], [4329.0, 11.0], [4229.0, 11.0], [4237.0, 11.0], [4245.0, 11.0], [4257.0, 11.0], [4253.0, 11.0], [4273.0, 11.0], [4577.0, 10.0], [4501.0, 10.0], [4485.0, 10.0], [4469.0, 11.0], [4361.0, 11.0], [4461.0, 11.0], [4425.0, 11.0], [4429.0, 11.0], [4437.0, 11.0], [4509.0, 10.0], [4505.0, 10.0], [4605.0, 10.0], [4593.0, 10.0], [4405.0, 10.0], [4557.0, 10.0], [4385.0, 11.0], [4529.0, 11.0], [4513.0, 11.0], [4669.0, 10.0], [4737.0, 10.0], [4745.0, 10.0], [4749.0, 10.0], [4753.0, 10.0], [4673.0, 10.0], [4789.0, 10.0], [4777.0, 10.0], [4761.0, 10.0], [4661.0, 10.0], [4657.0, 10.0], [4681.0, 10.0], [4693.0, 10.0], [4713.0, 10.0], [4689.0, 10.0], [4617.0, 10.0], [4637.0, 10.0], [4653.0, 10.0], [4633.0, 10.0], [4877.0, 10.0], [4885.0, 10.0], [2159.0, 21.0], [2175.0, 13.0], [2093.0, 15.0], [2123.0, 18.0], [2221.0, 9.0], [2235.0, 12.0], [2271.0, 17.0], [2273.0, 13.0], [2267.0, 13.0], [2381.0, 20.0], [2371.0, 19.0], [2471.0, 20.0], [2527.0, 17.0], [2541.0, 18.0], [2529.0, 16.0], [2445.0, 13.0], [2665.0, 10.0], [2679.0, 18.0], [2605.0, 19.0], [2681.0, 16.0], [2619.0, 18.0], [2795.0, 18.0], [2767.0, 18.0], [2707.0, 16.0], [2761.0, 17.0], [2783.0, 13.0], [2735.0, 17.0], [2877.0, 10.0], [2855.0, 2.0], [2935.0, 14.0], [2861.0, 14.0], [2863.0, 15.0], [2939.0, 15.0], [2933.0, 14.0], [3043.0, 12.0], [2959.0, 15.0], [3053.0, 14.0], [3059.0, 15.0], [3013.0, 15.0], [3049.0, 15.0], [3029.0, 15.0], [3187.0, 14.0], [3153.0, 14.0], [3157.0, 15.0], [3183.0, 14.0], [3137.0, 15.0], [3193.0, 14.0], [3195.0, 14.0], [3087.0, 14.0], [3131.0, 14.0], [3089.0, 15.0], [3121.0, 14.0], [3105.0, 14.0], [3207.0, 12.0], [3243.0, 6.0], [3291.0, 12.0], [3309.0, 13.0], [3221.0, 14.0], [3213.0, 12.0], [3211.0, 15.0], [3237.0, 14.0], [3257.0, 14.0], [3201.0, 13.0], [3205.0, 15.0], [3251.0, 14.0], [3385.0, 13.0], [3361.0, 14.0], [3363.0, 14.0], [3369.0, 14.0], [3379.0, 13.0], [3425.0, 13.0], [3439.0, 13.0], [3441.0, 13.0], [3405.0, 15.0], [3393.0, 13.0], [3449.0, 12.0], [3333.0, 13.0], [3391.0, 13.0], [3331.0, 14.0], [3417.0, 13.0], [3421.0, 14.0], [3521.0, 13.0], [3475.0, 13.0], [3499.0, 13.0], [3483.0, 13.0], [3563.0, 12.0], [3525.0, 13.0], [3551.0, 13.0], [3543.0, 13.0], [3537.0, 13.0], [3489.0, 13.0], [3641.0, 13.0], [3637.0, 9.0], [3629.0, 13.0], [3619.0, 12.0], [3677.0, 12.0], [3673.0, 13.0], [3601.0, 12.0], [3695.0, 12.0], [3687.0, 12.0], [3609.0, 13.0], [3667.0, 13.0], [3651.0, 13.0], [3597.0, 13.0], [3595.0, 13.0], [3769.0, 12.0], [3761.0, 10.0], [3757.0, 8.0], [3767.0, 12.0], [3765.0, 12.0], [3793.0, 12.0], [3789.0, 12.0], [3739.0, 12.0], [3715.0, 12.0], [3719.0, 12.0], [3727.0, 12.0], [3817.0, 12.0], [3831.0, 12.0], [3871.0, 12.0], [3847.0, 8.0], [3961.0, 11.0], [3915.0, 11.0], [3967.0, 11.0], [3921.0, 12.0], [3927.0, 11.0], [3949.0, 12.0], [3945.0, 11.0], [3939.0, 12.0], [3853.0, 12.0], [3859.0, 12.0], [3863.0, 12.0], [3875.0, 11.0], [3877.0, 12.0], [3893.0, 11.0], [3889.0, 12.0], [3895.0, 11.0], [3879.0, 11.0], [3845.0, 12.0], [3971.0, 12.0], [3973.0, 11.0], [3995.0, 11.0], [4063.0, 12.0], [4053.0, 10.0], [4001.0, 12.0], [4051.0, 12.0], [4015.0, 12.0], [4023.0, 11.0], [4027.0, 11.0], [4007.0, 11.0], [4013.0, 11.0], [4011.0, 11.0], [4081.0, 11.0], [4075.0, 11.0], [4043.0, 11.0], [4033.0, 12.0], [4142.0, 11.0], [4170.0, 11.0], [4118.0, 11.0], [4134.0, 12.0], [4226.0, 11.0], [4338.0, 11.0], [4330.0, 11.0], [4294.0, 11.0], [4262.0, 11.0], [4246.0, 11.0], [4258.0, 11.0], [4362.0, 11.0], [4478.0, 10.0], [4358.0, 11.0], [4454.0, 10.0], [4438.0, 11.0], [4434.0, 11.0], [4422.0, 10.0], [4598.0, 10.0], [4586.0, 10.0], [4502.0, 10.0], [4542.0, 10.0], [4534.0, 10.0], [4374.0, 10.0], [4382.0, 11.0], [4414.0, 11.0], [4570.0, 10.0], [4578.0, 10.0], [4370.0, 10.0], [4814.0, 10.0], [4822.0, 10.0], [4786.0, 10.0], [4770.0, 10.0], [4706.0, 10.0], [4674.0, 10.0], [4654.0, 10.0], [4774.0, 10.0], [4666.0, 10.0], [4878.0, 10.0], [4335.0, 11.0], [4299.0, 11.0], [4291.0, 11.0], [4183.0, 11.0], [4203.0, 11.0], [4223.0, 11.0], [4107.0, 11.0], [4155.0, 11.0], [4279.0, 11.0], [4331.0, 11.0], [4227.0, 10.0], [4351.0, 11.0], [4231.0, 11.0], [4267.0, 11.0], [4403.0, 10.0], [4443.0, 11.0], [4427.0, 11.0], [4439.0, 10.0], [4587.0, 10.0], [4499.0, 10.0], [4495.0, 11.0], [4607.0, 10.0], [4483.0, 10.0], [4543.0, 11.0], [4527.0, 10.0], [4591.0, 10.0], [4387.0, 11.0], [4471.0, 10.0], [4455.0, 11.0], [4463.0, 10.0], [4555.0, 11.0], [4407.0, 10.0], [4547.0, 10.0], [4563.0, 10.0], [4559.0, 10.0], [4567.0, 11.0], [4643.0, 10.0], [4663.0, 10.0], [4611.0, 10.0], [4711.0, 10.0], [4863.0, 10.0], [4679.0, 10.0], [4767.0, 10.0], [4795.0, 10.0], [4651.0, 10.0], [4843.0, 10.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 4928.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 2.0, "minX": 18.0, "maxY": 26.0, "series": [{"data": [[18.0, 2.0], [457.0, 12.0], [661.0, 2.0], [796.0, 18.0], [950.0, 23.0], [1215.0, 24.0], [1469.0, 15.0], [1493.0, 16.0], [1589.0, 4.0], [1557.0, 22.0], [1594.0, 19.0], [1588.0, 25.0], [1539.0, 26.0], [1620.0, 18.0], [1646.0, 19.0], [1727.0, 18.0], [1702.0, 19.0], [1677.0, 19.0], [1769.0, 2.0], [1877.0, 24.0], [1865.0, 15.0], [1885.0, 16.0], [1931.0, 12.0], [1953.0, 19.0], [2027.0, 17.0], [1994.0, 19.0], [2088.0, 17.0], [2140.0, 23.0], [2168.0, 22.0], [2096.0, 21.0], [2058.0, 15.0], [2200.0, 4.0], [2196.0, 20.0], [2206.0, 14.0], [2406.0, 2.0], [2380.0, 3.0], [2344.0, 17.0], [2356.0, 15.0], [2386.0, 19.0], [2402.0, 20.0], [2418.0, 13.0], [2554.0, 6.0], [2524.0, 20.0], [2556.0, 17.0], [2528.0, 16.0], [2454.0, 18.0], [2440.0, 14.0], [2612.0, 19.0], [2632.0, 15.0], [2684.0, 17.0], [2584.0, 18.0], [2582.0, 15.0], [2690.0, 4.0], [2796.0, 18.0], [2806.0, 16.0], [2756.0, 17.0], [2718.0, 18.0], [2914.0, 16.0], [2858.0, 12.0], [2932.0, 15.0], [2934.0, 14.0], [2896.0, 15.0], [2894.0, 15.0], [2890.0, 17.0], [2868.0, 15.0], [3050.0, 15.0], [3042.0, 12.0], [2952.0, 15.0], [3036.0, 14.0], [2974.0, 13.0], [3094.0, 12.0], [3192.0, 2.0], [3140.0, 5.0], [3150.0, 15.0], [3072.0, 7.0], [3134.0, 13.0], [3096.0, 13.0], [3102.0, 15.0], [3198.0, 14.0], [3114.0, 15.0], [3108.0, 15.0], [3310.0, 14.0], [3284.0, 8.0], [3212.0, 6.0], [3214.0, 15.0], [3258.0, 15.0], [3292.0, 14.0], [3272.0, 14.0], [3236.0, 14.0], [3250.0, 15.0], [3354.0, 14.0], [3392.0, 7.0], [3340.0, 13.0], [3380.0, 14.0], [3370.0, 14.0], [3346.0, 14.0], [3438.0, 13.0], [3448.0, 14.0], [3428.0, 13.0], [3402.0, 14.0], [3414.0, 14.0], [3336.0, 13.0], [3390.0, 13.0], [3408.0, 14.0], [3416.0, 13.0], [3418.0, 12.0], [3562.0, 13.0], [3500.0, 10.0], [3490.0, 13.0], [3506.0, 13.0], [3486.0, 12.0], [3556.0, 13.0], [3534.0, 13.0], [3576.0, 13.0], [3538.0, 13.0], [3536.0, 13.0], [3550.0, 13.0], [3514.0, 13.0], [3508.0, 13.0], [3512.0, 13.0], [3472.0, 13.0], [3470.0, 13.0], [3604.0, 13.0], [3592.0, 13.0], [3650.0, 11.0], [3678.0, 13.0], [3668.0, 13.0], [3586.0, 13.0], [3646.0, 12.0], [3642.0, 12.0], [3622.0, 13.0], [3648.0, 12.0], [3696.0, 12.0], [3612.0, 13.0], [3664.0, 12.0], [3600.0, 12.0], [3602.0, 12.0], [3596.0, 12.0], [3838.0, 11.0], [3778.0, 12.0], [3740.0, 8.0], [3760.0, 12.0], [3772.0, 10.0], [3714.0, 12.0], [3720.0, 12.0], [3734.0, 13.0], [3736.0, 12.0], [3742.0, 13.0], [3822.0, 12.0], [3798.0, 13.0], [3804.0, 12.0], [3792.0, 12.0], [3866.0, 12.0], [3914.0, 12.0], [3956.0, 11.0], [3906.0, 12.0], [3950.0, 11.0], [3920.0, 11.0], [3918.0, 12.0], [3946.0, 11.0], [3848.0, 12.0], [3854.0, 12.0], [3882.0, 11.0], [3890.0, 11.0], [3888.0, 12.0], [3874.0, 12.0], [3872.0, 12.0], [3894.0, 12.0], [3896.0, 12.0], [3844.0, 11.0], [4088.0, 11.0], [3978.0, 11.0], [4052.0, 11.0], [4058.0, 11.0], [4056.0, 11.0], [4046.0, 11.0], [4034.0, 11.0], [4048.0, 11.0], [4028.0, 12.0], [4016.0, 11.0], [4010.0, 11.0], [4064.0, 11.0], [4086.0, 11.0], [4074.0, 11.0], [4068.0, 11.0], [4066.0, 12.0], [4128.0, 11.0], [4108.0, 11.0], [4160.0, 11.0], [4180.0, 11.0], [4204.0, 11.0], [4220.0, 11.0], [4132.0, 11.0], [4136.0, 11.0], [4148.0, 11.0], [4144.0, 11.0], [4276.0, 11.0], [4280.0, 11.0], [4316.0, 11.0], [4308.0, 11.0], [4300.0, 11.0], [4348.0, 10.0], [4272.0, 11.0], [4224.0, 11.0], [4352.0, 11.0], [4464.0, 10.0], [4432.0, 10.0], [4420.0, 10.0], [4440.0, 11.0], [4368.0, 11.0], [4484.0, 11.0], [4392.0, 11.0], [4576.0, 11.0], [4404.0, 10.0], [4556.0, 10.0], [4600.0, 10.0], [4512.0, 10.0], [4504.0, 10.0], [4520.0, 10.0], [4528.0, 10.0], [4724.0, 10.0], [4656.0, 10.0], [4608.0, 10.0], [4728.0, 10.0], [4708.0, 10.0], [4752.0, 10.0], [4736.0, 10.0], [4696.0, 10.0], [4664.0, 10.0], [4684.0, 10.0], [4680.0, 10.0], [4672.0, 10.0], [4676.0, 10.0], [4700.0, 10.0], [4704.0, 10.0], [4916.0, 10.0], [4928.0, 10.0], [4157.0, 10.0], [4213.0, 11.0], [4101.0, 11.0], [4309.0, 11.0], [4317.0, 11.0], [4293.0, 11.0], [4205.0, 11.0], [4173.0, 11.0], [4181.0, 11.0], [4165.0, 11.0], [4209.0, 11.0], [4113.0, 11.0], [4121.0, 11.0], [4109.0, 12.0], [4141.0, 11.0], [4137.0, 11.0], [4129.0, 11.0], [4337.0, 11.0], [4277.0, 11.0], [4281.0, 11.0], [4333.0, 11.0], [4329.0, 11.0], [4229.0, 11.0], [4237.0, 11.0], [4245.0, 11.0], [4257.0, 11.0], [4253.0, 11.0], [4273.0, 11.0], [4577.0, 10.0], [4501.0, 10.0], [4485.0, 10.0], [4469.0, 10.0], [4361.0, 11.0], [4461.0, 11.0], [4425.0, 11.0], [4429.0, 10.0], [4437.0, 11.0], [4509.0, 10.0], [4505.0, 10.0], [4605.0, 10.0], [4593.0, 10.0], [4405.0, 10.0], [4557.0, 10.0], [4385.0, 10.0], [4529.0, 10.0], [4513.0, 11.0], [4669.0, 10.0], [4737.0, 10.0], [4745.0, 10.0], [4749.0, 10.0], [4753.0, 10.0], [4673.0, 10.0], [4789.0, 10.0], [4777.0, 10.0], [4761.0, 10.0], [4661.0, 10.0], [4657.0, 10.0], [4681.0, 10.0], [4693.0, 10.0], [4713.0, 10.0], [4689.0, 10.0], [4617.0, 10.0], [4637.0, 10.0], [4653.0, 10.0], [4633.0, 10.0], [4877.0, 10.0], [4885.0, 10.0], [2159.0, 21.0], [2175.0, 13.0], [2093.0, 15.0], [2123.0, 18.0], [2221.0, 9.0], [2235.0, 12.0], [2271.0, 17.0], [2273.0, 13.0], [2267.0, 13.0], [2381.0, 20.0], [2371.0, 19.0], [2471.0, 20.0], [2527.0, 17.0], [2541.0, 18.0], [2529.0, 16.0], [2445.0, 13.0], [2665.0, 9.0], [2679.0, 18.0], [2605.0, 19.0], [2681.0, 16.0], [2619.0, 18.0], [2795.0, 18.0], [2767.0, 18.0], [2707.0, 16.0], [2761.0, 17.0], [2783.0, 13.0], [2735.0, 17.0], [2877.0, 10.0], [2855.0, 2.0], [2935.0, 14.0], [2861.0, 14.0], [2863.0, 14.0], [2939.0, 15.0], [2933.0, 14.0], [3043.0, 12.0], [2959.0, 15.0], [3053.0, 14.0], [3059.0, 15.0], [3013.0, 15.0], [3049.0, 15.0], [3029.0, 15.0], [3187.0, 14.0], [3153.0, 14.0], [3157.0, 14.0], [3183.0, 14.0], [3137.0, 15.0], [3193.0, 14.0], [3195.0, 14.0], [3087.0, 14.0], [3131.0, 14.0], [3089.0, 15.0], [3121.0, 14.0], [3105.0, 14.0], [3207.0, 12.0], [3243.0, 6.0], [3291.0, 12.0], [3309.0, 13.0], [3221.0, 14.0], [3213.0, 12.0], [3211.0, 15.0], [3237.0, 14.0], [3257.0, 14.0], [3201.0, 13.0], [3205.0, 15.0], [3251.0, 14.0], [3385.0, 13.0], [3361.0, 14.0], [3363.0, 14.0], [3369.0, 14.0], [3379.0, 13.0], [3425.0, 13.0], [3439.0, 12.0], [3441.0, 13.0], [3405.0, 14.0], [3393.0, 13.0], [3449.0, 12.0], [3333.0, 13.0], [3391.0, 13.0], [3331.0, 14.0], [3417.0, 13.0], [3421.0, 14.0], [3521.0, 13.0], [3475.0, 13.0], [3499.0, 13.0], [3483.0, 13.0], [3563.0, 12.0], [3525.0, 13.0], [3551.0, 12.0], [3543.0, 13.0], [3537.0, 12.0], [3489.0, 13.0], [3641.0, 13.0], [3637.0, 9.0], [3629.0, 13.0], [3619.0, 12.0], [3677.0, 12.0], [3673.0, 13.0], [3601.0, 12.0], [3695.0, 12.0], [3687.0, 11.0], [3609.0, 13.0], [3667.0, 13.0], [3651.0, 13.0], [3597.0, 13.0], [3595.0, 13.0], [3769.0, 12.0], [3761.0, 10.0], [3757.0, 8.0], [3767.0, 12.0], [3765.0, 11.0], [3793.0, 12.0], [3789.0, 12.0], [3739.0, 12.0], [3715.0, 12.0], [3719.0, 12.0], [3727.0, 12.0], [3817.0, 12.0], [3831.0, 12.0], [3871.0, 12.0], [3847.0, 8.0], [3961.0, 11.0], [3915.0, 11.0], [3967.0, 11.0], [3921.0, 12.0], [3927.0, 11.0], [3949.0, 12.0], [3945.0, 11.0], [3939.0, 11.0], [3853.0, 12.0], [3859.0, 12.0], [3863.0, 12.0], [3875.0, 11.0], [3877.0, 12.0], [3893.0, 11.0], [3889.0, 11.0], [3895.0, 11.0], [3879.0, 11.0], [3845.0, 12.0], [3971.0, 12.0], [3973.0, 11.0], [3995.0, 11.0], [4063.0, 12.0], [4053.0, 10.0], [4001.0, 12.0], [4051.0, 12.0], [4015.0, 12.0], [4023.0, 11.0], [4027.0, 11.0], [4007.0, 11.0], [4013.0, 11.0], [4011.0, 11.0], [4081.0, 11.0], [4075.0, 11.0], [4043.0, 11.0], [4033.0, 12.0], [4142.0, 11.0], [4170.0, 11.0], [4118.0, 11.0], [4134.0, 12.0], [4226.0, 11.0], [4338.0, 11.0], [4330.0, 11.0], [4294.0, 11.0], [4262.0, 11.0], [4246.0, 11.0], [4258.0, 11.0], [4362.0, 11.0], [4478.0, 10.0], [4358.0, 11.0], [4454.0, 10.0], [4438.0, 11.0], [4434.0, 11.0], [4422.0, 10.0], [4598.0, 10.0], [4586.0, 10.0], [4502.0, 10.0], [4542.0, 10.0], [4534.0, 10.0], [4374.0, 10.0], [4382.0, 11.0], [4414.0, 11.0], [4570.0, 10.0], [4578.0, 10.0], [4370.0, 10.0], [4814.0, 10.0], [4822.0, 10.0], [4786.0, 10.0], [4770.0, 10.0], [4706.0, 10.0], [4674.0, 10.0], [4654.0, 10.0], [4774.0, 10.0], [4666.0, 10.0], [4878.0, 10.0], [4335.0, 11.0], [4299.0, 11.0], [4291.0, 11.0], [4183.0, 11.0], [4203.0, 11.0], [4223.0, 11.0], [4107.0, 11.0], [4155.0, 11.0], [4279.0, 11.0], [4331.0, 11.0], [4227.0, 10.0], [4351.0, 11.0], [4231.0, 11.0], [4267.0, 11.0], [4403.0, 10.0], [4443.0, 11.0], [4427.0, 11.0], [4439.0, 10.0], [4587.0, 10.0], [4499.0, 10.0], [4495.0, 11.0], [4607.0, 10.0], [4483.0, 10.0], [4543.0, 11.0], [4527.0, 10.0], [4591.0, 10.0], [4387.0, 11.0], [4471.0, 10.0], [4455.0, 11.0], [4463.0, 10.0], [4555.0, 10.0], [4407.0, 10.0], [4547.0, 10.0], [4563.0, 10.0], [4559.0, 10.0], [4567.0, 11.0], [4643.0, 10.0], [4663.0, 10.0], [4611.0, 10.0], [4711.0, 10.0], [4863.0, 10.0], [4679.0, 10.0], [4767.0, 10.0], [4795.0, 10.0], [4651.0, 10.0], [4843.0, 10.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 4928.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 2088.7833333333333, "minX": 1.76538864E12, "maxY": 4245.416666666667, "series": [{"data": [[1.76538876E12, 3952.95], [1.76538894E12, 3205.8333333333335], [1.76538924E12, 2304.9166666666665], [1.76538906E12, 3939.6666666666665], [1.76538888E12, 3230.7166666666667], [1.76538918E12, 4181.116666666667], [1.7653887E12, 3898.633333333333], [1.765389E12, 3480.4166666666665], [1.76538864E12, 2088.7833333333333], [1.76538882E12, 3669.1666666666665], [1.76538912E12, 4245.416666666667]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76538924E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 2087.983333333333, "minX": 1.76538864E12, "maxY": 4245.483333333334, "series": [{"data": [[1.76538876E12, 3953.016666666667], [1.76538894E12, 3205.866666666667], [1.76538924E12, 2305.75], [1.76538906E12, 3939.6666666666665], [1.76538888E12, 3230.6666666666665], [1.76538918E12, 4181.05], [1.7653887E12, 3898.616666666667], [1.765389E12, 3480.383333333333], [1.76538864E12, 2087.983333333333], [1.76538882E12, 3669.133333333333], [1.76538912E12, 4245.483333333334]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.76538924E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 4175.966666666666, "minX": 1.76538864E12, "maxY": 8490.966666666667, "series": [{"data": [[1.76538876E12, 7906.033333333334], [1.76538894E12, 6411.716666666666], [1.76538924E12, 4611.5], [1.76538906E12, 7879.333333333333], [1.76538888E12, 6461.333333333333], [1.76538918E12, 8362.1], [1.7653887E12, 7797.233333333334], [1.765389E12, 6960.783333333334], [1.76538864E12, 4175.966666666666], [1.76538882E12, 7338.266666666666], [1.76538912E12, 8490.966666666667]], "isOverall": false, "label": "GetAccountByAlias-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76538924E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 4175.966666666666, "minX": 1.76538864E12, "maxY": 8490.966666666667, "series": [{"data": [[1.76538876E12, 7906.033333333334], [1.76538894E12, 6411.716666666666], [1.76538924E12, 4611.5], [1.76538906E12, 7879.333333333333], [1.76538888E12, 6461.333333333333], [1.76538918E12, 8362.1], [1.7653887E12, 7797.233333333334], [1.765389E12, 6960.783333333334], [1.76538864E12, 4175.966666666666], [1.76538882E12, 7338.266666666666], [1.76538912E12, 8490.966666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.76538924E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, -18000000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

