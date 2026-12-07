<?require($_SERVER["DOCUMENT_ROOT"] . "/bitrix/modules/main/include/prolog_before.php"); ?>
<?
CModule::IncludeModule('iblock');
global $USER;
if (!$USER->IsAuthorized()) {
    echo "Error: Unauthorized";
    require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");
    die();
}
$id = (int)$_POST['id'];
$nVal = [];
if (!empty($_POST['name'])) {
	$nVal = json_decode((string)$_POST['name'], true) ?? [];
}
if ($id <= 0 || !is_array($nVal) || empty($nVal)) {
    echo "Error: Invalid request";
    require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");
    die();
}
$formImage = CIBlockElement::GetList (
	Array("ID" => "ASC"),
	Array("IBLOCK_ID" => 5, "ID" => $id),
	false,
	false,
	Array(
		'ID', 
		'NAME',
		'PREVIEW_TEXT',
		'DETAIL_TEXT',
	)
);
if(is_array($nVal) && !empty($nVal)) {
	foreach($nVal as &$vl){
		$vl = str_replace("text", "", $vl);
		$vl = str_replace("group", "", $vl);
	}
	$newKey = min($nVal);
	while($arFields = $formImage->GetNext()){
		if(!empty($arFields["DETAIL_TEXT"])){
			$arForm = $arFields["DETAIL_TEXT"];
		} else {
			$arForm = $arFields["PREVIEW_TEXT"];
		}
		$arForm = json_decode($arForm, true) ?? [];
		/*$nGroupLast = 0;
		foreach($arForm as $key => $form){
			if(array_key_exists('group', $form) && $form['group'] == 'true') {
				$nGroup = str_replace("group", "", $form['name']);
				if($nGroup > $nGroupLast) {
					$nGroupLast = $nGroup;
				}
			}
		}*/
		$nGroupLast = 0;
		$nGroupLast++;
		$lGroup = 0;
		$rGroup = 0;
		$bGroup= 0;
		$yGroup = 0;
		$wGroup = 0;
		$jGroup = 0;
		$arGroup = array('group' => 'true', 'name' => 'group'.$newKey, 'id' => $nVal, 'x' => $lGroup, 'y' => $yGroup, 'w' => $wGroup, 'h' => $hGroup, 'text' => '');
		foreach($nVal as $v){
			if($arGroup['text'] != ''){
				$arGroup['text'] .= '';
			}
			if(isset($arForm[$v]['group']) && $arForm[$v]['group'] === 'true'){
				$addVal = array_merge($nVal, (array)$arForm[$v]['id']);
				$nVal = array_unique($addVal);
			}
			$arGroup['text'] .= $arForm[$v]['text'];
			$ythis = $arForm[$v]['y'];
			$lthis = $arForm[$v]['x'];
			$wthis = $arForm[$v]['w'];
			$rthis = $lthis + $wthis;
			$hthis = $arForm[$v]['h'];
			if($ythis < $yGroup || $yGroup == 0) {
				$yGroup = $ythis;
			}
			if($lGroup > $lthis || $lGroup == 0) {
				$lGroup = $lthis;
			}
			if($rGroup < $rthis || $rGroup == 0) {
				$rGroup = $rthis;
			}
			if($ythis+$hthis > $bGroup) {
				$bGroup = $ythis+$hthis;
				$hGroup = $bGroup - $yGroup;
			}
			unset($arForm[$v]);
		}
		$wGroup = $rGroup - $lGroup;
		$arGroup['id'] = $nVal;
		$arGroup['x'] = $lGroup;
		$arGroup['y'] = $yGroup;
		$arGroup['w'] = $wGroup;
		$arGroup['h'] = $hGroup;
		$arForm[$newKey] = $arGroup;
		ksort($arForm);
		$arForm = json_encode($arForm);
	}
	
	$el = new CIBlockElement;
	
	$arLoadProductArray = array(
		"DETAIL_TEXT_TYPE" =>"html",
		"DETAIL_TEXT" => $arForm,
	);
	// с помощью Add обновляем элемент
	if ($newElement = $el->Update($id, $arLoadProductArray)) {
		echo "Параграф №" . $nGroupLast;
	} else {
		echo "Error: " . $el->LAST_ERROR;
	}
} else {
	echo "Error: Array empty";
}?>
<?require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");?>