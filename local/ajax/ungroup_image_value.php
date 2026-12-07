<?require($_SERVER["DOCUMENT_ROOT"] . "/bitrix/modules/main/include/prolog_before.php"); ?>
<?
CModule::IncludeModule('iblock');
$nGroup = $_POST['name'];

$formImage = CIBlockElement::GetList (
	Array("ID" => "ASC"),
	Array("IBLOCK_ID" => 5, "ID" => $_POST['id']),
	false,
	false,
	Array(
		'ID', 
		'NAME',
		'PREVIEW_TEXT',
		'DETAIL_TEXT',
	)
);
if(!empty($nGroup)) {
	foreach($nVal as &$vl){
		$vl = str_replace("text", "", $vl);
	}
	while($arFields = $formImage->GetNext()){
		$arForm = $arFields["DETAIL_TEXT"];
		$defaultForm = $arFields["PREVIEW_TEXT"];
		$arForm = json_decode($arForm, true) ?? [];
		$defaultForm = json_decode($defaultForm, true) ?? [];
		foreach($arForm as $k => $form){
			if($form["name"] == $nGroup){
				$arGroup = $form;
				unset($arForm[$k]);
				foreach($arGroup['id'] as $n){
					if(!array_key_exists($n, $arForm)) {
						$arForm[$n] = $defaultForm[$n];
					} else {
						$arForm[] = $defaultForm[$n];
					}
				}
			}
		}
		ksort($arForm);
		$arForm = json_encode($arForm);
	}
	
	$el = new CIBlockElement;
	
	$arLoadProductArray = array(
		"DETAIL_TEXT_TYPE" =>"html",
		"DETAIL_TEXT" => $arForm,
	);
	// с помощью Add обновляем элемент
	if ($newElement = $el->Update($_POST['id'], $arLoadProductArray)) {
		echo "Параграф №" . $nGroupLast;
	} else {
		echo "Error: " . $el->LAST_ERROR;
	}
} else {
	echo "Error: Group does not exist";
}?>
<?require($_SERVER["DOCUMENT_ROOT"]."/bitrix/modules/main/include/epilog_after.php");?>